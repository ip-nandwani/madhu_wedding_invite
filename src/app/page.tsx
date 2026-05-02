"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

const EnvelopePreloader = dynamic(() => import("@/components/EnvelopePreloader"), { ssr: false });
const HeroSection = dynamic(() => import("@/components/HeroSection"), { ssr: false });
const EventsTimeline = dynamic(() => import("@/components/EventsTimeline"), { ssr: false });
const VenueSection = dynamic(() => import("@/components/VenueSection"), { ssr: false });
const GallerySection = dynamic(() => import("@/components/GallerySection"), { ssr: false });
const RSVPSection = dynamic(() => import("@/components/RSVPSection"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const FloatingPetals = dynamic(() => import("@/components/FloatingPetals"), { ssr: false });
const AudioToggle = dynamic(() => import("@/components/AudioToggle"), { ssr: false });
const MobileNav = dynamic(() => import("@/components/MobileNav"), { ssr: false });

function DepthSection({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const z = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [-80, 0, 0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.3, 1, 1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.94, 1, 1, 0.97]);
  const rotateX = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [3, 0, 0, -2]);

  return (
    <motion.div
      ref={ref}
      className="depth-section"
      style={{
        translateZ: z,
        opacity,
        scale,
        rotateX,
        transformOrigin: "center center",
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [showContent, setShowContent] = useState(false);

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
            <DepthSection index={0}>
              <section id="hero">
                <HeroSection />
              </section>
            </DepthSection>

            <DepthSection index={1}>
              <section id="events">
                <EventsTimeline />
              </section>
            </DepthSection>

            <DepthSection index={2}>
              <section id="venues">
                <VenueSection />
              </section>
            </DepthSection>

            <DepthSection index={3}>
              <section id="gallery">
                <GallerySection />
              </section>
            </DepthSection>

            <DepthSection index={4}>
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
