"use client";

import { useEffect, useState } from "react";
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
  void index;
  return <div className="depth-section">{children}</div>;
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
