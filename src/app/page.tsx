"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";

const EnvelopePreloader = dynamic(() => import("@/components/EnvelopePreloader"), { ssr: false });
const EventsTimeline = dynamic(() => import("@/components/EventsTimeline"), { ssr: false });
const RSVPSection = dynamic(() => import("@/components/RSVPSectionSimple"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const FloatingPetals = dynamic(() => import("@/components/FloatingPetals"), { ssr: false });
const AudioToggle = dynamic(() => import("@/components/AudioToggle"), { ssr: false });

function DepthSection({
  children,
  index,
  nextHref,
  showScrollCue = true,
  onNavigate,
}: {
  children: React.ReactNode;
  index: number;
  nextHref?: string;
  showScrollCue?: boolean;
  onNavigate?: (href: string) => void;
}) {
  return (
    <div className="screen-section depth-section">
      {children}
      {showScrollCue && index < 3 && nextHref && <ScrollCue href={nextHref} onNavigate={onNavigate} appearImmediately={index === 0} />}
    </div>
  );
}

function ScrollCue({ href = "#events", onNavigate, appearImmediately = false }: { href?: string; onNavigate?: (href: string) => void; appearImmediately?: boolean }) {
  const handleClick = () => {
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: "max(20px, env(safe-area-inset-bottom))",
        zIndex: 30,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label="Scroll to the next section"
        initial={appearImmediately ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: appearImmediately ? 0 : 1.2, duration: 0.6 }}
        style={{
          pointerEvents: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          border: "none",
          background: "transparent",
          color: "#7A1F2B",
          cursor: "pointer",
          fontFamily: "var(--font-cinzel), serif",
          fontSize: 10,
          letterSpacing: 4,
          textTransform: "uppercase",
        }}
      >
        <span style={{ paddingLeft: 4 }}>Scroll</span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
          style={{ fontSize: 20, lineHeight: 0.8, color: "var(--gold)" }}
        >
          ↓
        </motion.span>
      </motion.button>
    </div>
  );
}

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [canScrollMore, setCanScrollMore] = useState(true);
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const dismissedByWheelRef = useRef(false);

  const scrollToOffset = useCallback((targetTop: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const clampedTop = Math.max(0, Math.min(targetTop, el.scrollHeight - el.clientHeight));
    if (Math.abs(el.scrollTop - clampedTop) <= 2) return;

    el.scrollTo({ top: clampedTop, behavior: "smooth" });
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      const wrapper = target.closest<HTMLElement>(".screen-section") ?? target;
      scrollToOffset(wrapper.offsetTop);
    },
    [scrollToOffset]
  );

  useEffect(() => {
    document.documentElement.style.overflowY = showContent ? "auto" : "hidden";
    document.body.style.overflowY = showContent ? "visible" : "hidden";

    return () => {
      document.documentElement.style.overflowY = "";
      document.body.style.overflowY = "";
    };
  }, [showContent]);

  useEffect(() => {
    if (!showContent) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    let wheelTimer: number | null = null;
    let wheelDirection = 0;
    let wheelLimit = 0;
    let wheelTransition = false;
    let wheelDeltas: number[] = [];
    let openingWheelUntil = dismissedByWheelRef.current ? performance.now() + 250 : 0;
    let touch: {
      startY: number;
      lastY: number;
      lastTime: number;
      velocity: number;
      direction: number;
      limit: number;
      min: number;
      max: number;
      transition: boolean;
    } | null = null;
    let momentumFrame: number | null = null;

    const getScrollLimit = (direction: number) => {
      const sections = Array.from(el.querySelectorAll<HTMLElement>(":scope > .screen-section"));
      const top = el.scrollTop;
      let index = sections.length - 1;
      while (index > 0 && sections[index].offsetTop > top + 2) index--;
      const current = sections[Math.max(0, index)];
      if (!current) return null;

      const start = current.offsetTop;
      const end = Math.max(start, start + current.offsetHeight - el.clientHeight);
      const insideLongSection = direction > 0 ? top < end - 2 : top > start + 2;
      const adjacent = sections[index + direction];
      const limit = insideLongSection
        ? direction > 0 ? end : start
        : adjacent
          ? direction > 0
            ? adjacent.offsetTop
            : Math.max(adjacent.offsetTop, adjacent.offsetTop + adjacent.offsetHeight - el.clientHeight)
          : top;
      return { limit, transition: !insideLongSection, start, end };
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.deltaY === 0) return;

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("[data-scroll-lock]")) {
        if (!target.closest("[data-scrollable-dialog]")) event.preventDefault();
        return;
      }

      const rect = el.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return;
      event.preventDefault();
      const now = performance.now();
      // Consume the tail of the gesture that dismissed the envelope.
      if (now < openingWheelUntil) {
        openingWheelUntil = now + 250;
        return;
      }

      if (momentumFrame !== null) cancelAnimationFrame(momentumFrame);
      momentumFrame = null;
      const direction = Math.sign(event.deltaY);
      const magnitude = Math.abs(event.deltaY);
      const recentPeak = Math.max(0, ...wheelDeltas);
      // A new swipe rises above the preceding momentum; elapsed time alone must not unlock a boundary.
      const freshSwipe = wheelDeltas.length === 3
        && magnitude >= 8
        && magnitude >= recentPeak * 1.6
        && magnitude - recentPeak >= 6
        && Math.abs(el.scrollTop - wheelLimit) <= 2;
      if (wheelTimer === null || direction !== wheelDirection || freshSwipe) {
        const bounds = getScrollLimit(direction);
        if (!bounds) return;
        wheelTransition = bounds.transition;
        wheelDirection = direction;
        wheelLimit = bounds.limit;
        wheelDeltas = [];
        if (wheelTransition) scrollToOffset(wheelLimit);
      }
      wheelDeltas.push(magnitude);
      if (wheelDeltas.length > 3) wheelDeltas.shift();

      if (!wheelTransition) {
        const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? el.clientHeight : 1;
        const next = el.scrollTop + event.deltaY * unit;
        el.scrollTo({
          top: direction > 0 ? Math.min(next, wheelLimit) : Math.max(next, wheelLimit),
          behavior: "instant",
        });
      }

      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        wheelTimer = null;
      }, 250);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (momentumFrame !== null) cancelAnimationFrame(momentumFrame);
      momentumFrame = null;
      const target = event.target instanceof Element ? event.target : null;
      if (event.touches.length !== 1 || target?.closest("[data-scroll-lock]")) {
        touch = null;
        return;
      }
      const y = event.touches[0].clientY;
      touch = { startY: y, lastY: y, lastTime: performance.now(), velocity: 0, direction: 0, limit: 0, min: 0, max: 0, transition: false };
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 1) {
        touch = null;
        return;
      }
      const y = event.touches[0].clientY;
      const distance = touch.startY - y;
      if (touch.direction === 0) {
        if (Math.abs(distance) < 8) return;
        touch.direction = Math.sign(distance);
        const bounds = getScrollLimit(touch.direction);
        if (!bounds) {
          touch = null;
          return;
        }
        touch.limit = bounds.limit;
        touch.transition = bounds.transition;
        touch.min = bounds.start;
        touch.max = bounds.end;
      }

      event.preventDefault();
      const now = performance.now();
      const delta = touch.lastY - y;
      touch.velocity = Math.max(-2.5, Math.min(2.5, delta / Math.max(1, now - touch.lastTime)));
      touch.lastY = y;
      touch.lastTime = now;
      if (!touch.transition) {
        el.scrollTo({ top: Math.max(touch.min, Math.min(touch.max, el.scrollTop + delta)), behavior: "instant" });
      }
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (!touch) return;
      const gesture = touch;
      touch = null;
      if (event.type === "touchcancel" || gesture.direction === 0) return;
      if (gesture.transition) {
        if (Math.abs(gesture.startY - gesture.lastY) >= 35) scrollToOffset(gesture.limit);
        return;
      }
      if (performance.now() - gesture.lastTime > 100) return;

      let velocity = gesture.velocity;
      let lastTime = performance.now();
      const coast = (now: number) => {
        const elapsed = Math.min(now - lastTime, 32);
        lastTime = now;
        const top = Math.max(gesture.min, Math.min(gesture.max, el.scrollTop + velocity * elapsed));
        el.scrollTo({ top, behavior: "instant" });
        velocity *= Math.pow(0.94, elapsed / 16);
        if (Math.abs(velocity) > 0.02 && top > gesture.min && top < gesture.max) {
          momentumFrame = requestAnimationFrame(coast);
        } else {
          momentumFrame = null;
        }
      };
      momentumFrame = requestAnimationFrame(coast);
    };

    const updateScrollCue = () => {
      const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
      setCanScrollMore(remaining > 4);
    };

    el.scrollTo({ top: 0, behavior: "instant" });
    updateScrollCue();
    el.addEventListener("scroll", updateScrollCue, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });
    el.addEventListener("touchend", handleTouchEnd, { passive: true });
    el.addEventListener("touchcancel", handleTouchEnd, { passive: true });
    window.addEventListener("resize", updateScrollCue);

    return () => {
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      if (momentumFrame !== null) cancelAnimationFrame(momentumFrame);
      el.removeEventListener("scroll", updateScrollCue);
      window.removeEventListener("wheel", handleWheel, true);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
      el.removeEventListener("touchend", handleTouchEnd);
      el.removeEventListener("touchcancel", handleTouchEnd);
      window.removeEventListener("resize", updateScrollCue);
    };
  }, [showContent, scrollToOffset]);

  return (
    <>
      {!showContent && (
        <EnvelopePreloader onComplete={(dismissedByWheel) => {
          dismissedByWheelRef.current = dismissedByWheel;
          setShowContent(true);
        }} />
      )}

      {showContent && (
        <>
          <FloatingPetals />
          <AudioToggle />

          <main ref={scrollContainerRef} className="relative z-10 scroll-perspective invitation-scroll-snap">
            <DepthSection index={0} nextHref="#events" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="hero">
                <HeroSection />
              </section>
            </DepthSection>

            <DepthSection index={1} nextHref="#rsvp" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="events">
                <EventsTimeline />
              </section>
            </DepthSection>

            <DepthSection index={2} nextHref="#footer" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="rsvp">
                <RSVPSection />
              </section>
            </DepthSection>

            <DepthSection index={3} showScrollCue={false}>
              <section id="footer">
                <Footer />
              </section>
            </DepthSection>
          </main>
        </>
      )}
    </>
  );
}
