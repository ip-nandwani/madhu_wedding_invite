"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const EnvelopePreloader = dynamic(() => import("@/components/EnvelopePreloader"), { ssr: false });
const HeroSection = dynamic(() => import("@/components/HeroSection"), { ssr: false });
const EventsTimeline = dynamic(() => import("@/components/EventsTimeline"), { ssr: false });
const VenueSection = dynamic(() => import("@/components/VenueSection"), { ssr: false });
const GallerySection = dynamic(() => import("@/components/GallerySection"), { ssr: false });
const RSVPSection = dynamic(() => import("@/components/RSVPSectionSimple"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const FloatingPetals = dynamic(() => import("@/components/FloatingPetals"), { ssr: false });
const AudioToggle = dynamic(() => import("@/components/AudioToggle"), { ssr: false });
const MobileNav = dynamic(() => import("@/components/MobileNav"), { ssr: false });

function DepthSection({ children, index, nextHref }: { children: React.ReactNode; index: number; nextHref?: string }) {
  void index;
  return (
    <div className="screen-section depth-section">
      {children}
      {nextHref && <ScrollCue href={nextHref} />}
    </div>
  );
}

function ScrollCue({ href = "#events" }: { href?: string }) {
  const handleClick = () => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to the next section"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      style={{
        position: "absolute",
        left: "50%",
        bottom: "max(20px, env(safe-area-inset-bottom))",
        transform: "translateX(-50%)",
        zIndex: 30,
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
      <span>Scroll</span>
      <motion.span
        aria-hidden="true"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 20, lineHeight: 0.8, color: "var(--gold)" }}
      >
        ↓
      </motion.span>
    </motion.button>
  );
}

export default function Home() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflowY = showContent ? "auto" : "hidden";
    document.body.style.overflowY = showContent ? "visible" : "hidden";

    return () => {
      document.documentElement.style.overflowY = "";
      document.body.style.overflowY = "";
    };
  }, [showContent]);

  return (
    <>
      {!showContent && (
        <EnvelopePreloader onComplete={() => setShowContent(true)} />
      )}

      {showContent && (
        <>
          <FloatingPetals />
          <AudioToggle />
          <MobileNav />

          <main className="relative z-10 scroll-perspective">
            <DepthSection index={0} nextHref="#events">
              <section id="hero">
                <HeroSection />
              </section>
            </DepthSection>

            <DepthSection index={1} nextHref="#venues">
              <section id="events">
                <EventsTimeline />
              </section>
            </DepthSection>

            <DepthSection index={2} nextHref="#gallery">
              <section id="venues">
                <VenueSection />
              </section>
            </DepthSection>

            <DepthSection index={3} nextHref="#rsvp">
              <section id="gallery">
                <GallerySection />
              </section>
            </DepthSection>

            <DepthSection index={4} nextHref="#footer">
              <section id="rsvp">
                <RSVPSection />
              </section>
            </DepthSection>

            <DepthSection index={5}>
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
