"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EnvelopePreloaderProps {
  onComplete: () => void;
}

const PETALS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * 360;
  const radius = 100 + Math.random() * 200;
  const tx = Math.cos((angle * Math.PI) / 180) * radius;
  const ty = -Math.abs(Math.sin((angle * Math.PI) / 180)) * radius - 60;
  const rot = Math.random() * 360;
  const size = 6 + Math.random() * 8;
  const delay = 0.2 + Math.random() * 0.6;
  const color = ["#F2D7D5", "#C9A0A0", "#C3B1D6", "#E8D5A3"][i % 4];
  return { tx, ty, rot, size, delay, color };
});

export default function EnvelopePreloader({ onComplete }: EnvelopePreloaderProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);

  const handleSealTap = useCallback(() => {
    if (isOpened) return;
    setIsOpened(true);
    setTimeout(() => {
      setIsDismissing(true);
      setTimeout(onComplete, 800);
    }, 3000);
  }, [isOpened, onComplete]);

  const handleSkip = useCallback(() => {
    if (!isOpened) return;
    setIsDismissing(true);
    setTimeout(onComplete, 600);
  }, [isOpened, onComplete]);

  return (
    <AnimatePresence>
      {!isDismissing && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--ivory)",
          }}
        >
          <div style={{ position: "relative", width: 280, height: 200, perspective: 1000 }}>
            {/* Envelope body */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(165deg, #F7E8E5 0%, var(--blush) 50%, #EDCDC9 100%)",
                borderRadius: 12,
                boxShadow: "inset 0 0 0 1.5px rgba(197, 165, 90, 0.4), 0 12px 48px rgba(60, 47, 47, 0.12), 0 2px 8px rgba(60, 47, 47, 0.06)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 8,
                  borderRadius: 8,
                  border: "0.5px solid rgba(197, 165, 90, 0.2)",
                }}
              />
            </div>

            {/* Flap */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 100,
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
                transform: isOpened ? "rotateX(-180deg)" : "rotateX(0deg)",
                transition: "transform 1.6s cubic-bezier(0.4, 0, 0.15, 1)",
                zIndex: isOpened ? 0 : 3,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, #F7E8E5 0%, var(--blush) 100%)",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  backfaceVisibility: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    boxShadow: "inset 0 0 0 1.5px rgba(197, 165, 90, 0.3)",
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, #EAD5D2 0%, #F2D7D5 100%)",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  transform: "rotateX(180deg)",
                  backfaceVisibility: "hidden",
                }}
              />
            </div>

            {/* Wax Seal — the main CTA */}
            <motion.button
              onClick={handleSealTap}
              animate={
                isOpened
                  ? { opacity: 0, scale: 0.3, rotate: 45 }
                  : { scale: [1, 1.06, 1] }
              }
              transition={
                isOpened
                  ? { duration: 0.6 }
                  : { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }
              style={{
                position: "absolute",
                top: -22,
                left: "50%",
                marginLeft: -30,
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #dbb465, var(--gold) 55%, #a08840 100%)",
                boxShadow: "0 4px 16px rgba(60, 47, 47, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.3), 0 0 20px rgba(197, 165, 90, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 5,
                color: "var(--ivory)",
                fontSize: 14,
                fontFamily: "var(--font-great-vibes), cursive",
                letterSpacing: 1,
                border: "none",
                cursor: "pointer",
                outline: "none",
              }}
              aria-label="Tap to open the invitation"
            >
              <span style={{ textShadow: "0 1px 3px rgba(60, 47, 47, 0.4)" }}>
                M&nbsp;♥&nbsp;L
              </span>
            </motion.button>

            {/* Petal particles — on open */}
            {PETALS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0 }}
                animate={
                  isOpened
                    ? {
                        opacity: [0, 0.9, 0],
                        x: p.tx,
                        y: p.ty,
                        rotate: p.rot,
                        scale: [0, 1.2, 0.4],
                      }
                    : {}
                }
                transition={{ duration: 2.2, delay: p.delay, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  top: "40%",
                  left: "50%",
                  width: p.size,
                  height: p.size * 1.5,
                  borderRadius: "50% 50% 50% 0",
                  background: p.color,
                  pointerEvents: "none",
                  zIndex: 6,
                }}
              />
            ))}

            {/* Card rising from envelope */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isOpened ? { opacity: 1, y: -80 } : { opacity: 0, y: 30 }}
              transition={{ duration: 1.6, delay: isOpened ? 0.8 : 0, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: 16,
                left: 16,
                right: 16,
                height: 120,
                background: "linear-gradient(170deg, #FFFEFB 0%, var(--ivory) 100%)",
                borderRadius: 8,
                border: "1px solid rgba(197, 165, 90, 0.35)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                zIndex: 1,
                boxShadow: "0 8px 32px rgba(60, 47, 47, 0.1)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-great-vibes), cursive",
                  fontSize: 28,
                  color: "var(--brown)",
                  letterSpacing: 1,
                }}
              >
                You&apos;re invited
              </span>
              <span
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  fontSize: 10,
                  color: "var(--rose)",
                  letterSpacing: 3,
                  textTransform: "uppercase",
                }}
              >
                Madhu &amp; Lokesh
              </span>
            </motion.div>
          </div>

          {/* Bottom text */}
          <AnimatePresence>
            {!isOpened && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{
                  marginTop: 48,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    border: "1.5px solid rgba(197, 165, 90, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M13.8 12H3" />
                  </svg>
                </motion.div>
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: 14,
                    color: "var(--brown)",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    opacity: 0.6,
                  }}
                >
                  Tap the seal to open
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* After open — scroll to enter */}
          <AnimatePresence>
            {isOpened && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 2 }}
                onClick={handleSkip}
                style={{
                  marginTop: 56,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: 14,
                    color: "var(--brown)",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    opacity: 0.6,
                  }}
                >
                  Enter the celebration
                </span>
                <motion.span
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ fontSize: 18, color: "var(--gold)" }}
                >
                  ↓
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
