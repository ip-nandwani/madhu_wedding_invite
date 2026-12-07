"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { startAmbientAudio } from "@/lib/ambientAudio";
import Image from "next/image";
import monogramImage from "@/app/Elegant Maroon Hindi-English Monogram with Lotus Accents.png";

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
  const color = ["#C5A55A", "#E5D3AA", "#7A1F2B", "#3F1018"][i % 4];
  return { tx, ty, rot, size, delay, color };
});

export default function EnvelopePreloader({ onComplete }: EnvelopePreloaderProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);

  const handleSealTap = useCallback(() => {
    if (isOpened) return;
    void startAmbientAudio();
    setIsOpened(true);
  }, [isOpened]);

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
            background:
              "radial-gradient(circle at 50% 42%, rgba(122,31,43,0.10), transparent 22%), radial-gradient(circle at 50% 100%, rgba(197,165,90,0.10), transparent 30%), repeating-linear-gradient(32deg, rgba(98,86,62,0.022) 0 1px, transparent 1px 5px), repeating-linear-gradient(122deg, rgba(255,255,255,0.46) 0 1px, transparent 1px 7px), #FFFDF7",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "min(340px, calc(100vw - 40px))",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: "translateY(-8px)",
            }}
          >
            <AnimatePresence>
              {!isOpened && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    height: 22,
                    marginBottom: 22,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: 11,
                    color: "#7A1F2B",
                    letterSpacing: 4,
                    lineHeight: 1,
                    textAlign: "center",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  You are invited
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ position: "relative", width: 280, height: 200, perspective: 1000 }}>
              {/* Envelope body */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(145deg, #FFFDF7 0%, #F7F1E4 55%, #EEE3CA 100%)",
                  border: "none",
                  borderRadius: 4,
                  boxShadow: "0 20px 70px rgba(20, 31, 56, 0.16), inset 0 0 0 8px rgba(197,165,90,0.06)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 8,
                    borderRadius: 8,
                    border: "none",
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
                    background: "linear-gradient(180deg, #872638 0%, #5F1724 100%)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      boxShadow: "inset 0 0 0 1.5px rgba(197,165,90,0.3)",
                    }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, #FFFDF7 0%, #F2E4C1 100%)",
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
                  top: 50,
                  left: "50%",
                  marginLeft: -32,
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 32% 28%, #F2DCAD 0%, #D9BF80 32%, var(--gold) 58%, #957439 100%)",
                  boxShadow: "0 8px 22px rgba(23, 35, 63, 0.28), inset 0 0 0 2px rgba(255, 248, 220, 0.42), inset 0 0 0 5px rgba(145, 112, 57, 0.22), 0 0 28px rgba(197, 165, 90, 0.26)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 5,
                  color: "var(--navy)",
                  border: "none",
                  cursor: "pointer",
                  outline: "none",
                }}
                aria-label="Tap to open the invitation"
              >
                <Image
                  src={monogramImage}
                  alt="Elegant Maroon Hindi-English Monogram with Lotus Accents"
                  fill
                  sizes="64px"
                  priority
                  style={{ objectFit: "cover", borderRadius: "50%" }}
                />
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
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={isOpened ? { opacity: 1, y: -120, scale: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
                transition={{ duration: 1.2, delay: isOpened ? 0.7 : 0, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "absolute",
                  top: 16,
                  left: 8,
                  right: 8,
                  height: 210,
                  background: "linear-gradient(170deg, #FFFDF8 0%, #F8F1DF 72%, #F2E4C1 100%)",
                  borderRadius: 10,
                  border: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  overflow: "hidden",
                  zIndex: 1,
                  boxShadow: "0 18px 44px rgba(23, 35, 63, 0.16)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 7,
                    border: "1px solid rgba(197, 165, 90, 0.28)",
                    borderRadius: 6,
                    pointerEvents: "none",
                  }}
                />

                <span
                  style={{
                    marginTop: 16,
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: 8,
                    color: "#26385F",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                  }}
                >
                  Together with their families
                </span>

                <div
                  style={{
                    marginTop: 4,
                    fontFamily: "var(--font-pinyon), cursive",
                    fontSize: 30,
                    color: "#26385F",
                    lineHeight: 1,
                    textAlign: "center",
                  }}
                >
                  Madhu <span style={{ color: "var(--gold)", fontSize: 20 }}>&amp;</span> Surendra
                </div>

                <svg
                  viewBox="0 0 180 76"
                  width="180"
                  height="76"
                  aria-label="Illustration of Madhu and Surendra"
                  style={{ marginTop: 2, flexShrink: 0 }}
                >
                  <ellipse cx="90" cy="70" rx="64" ry="5" fill="#C5A55A" opacity="0.12" />

                  {/* Bride */}
                  <path d="M49 66c-5-18-1-33 12-39 13-6 27 2 29 17l5 22z" fill="#D8C5A1" />
                  <circle cx="69" cy="24" r="10" fill="#A66A4A" />
                  <path d="M58 23c1-12 9-16 16-12 6 3 8 10 6 17-3-5-7-9-12-10-4 4-7 6-10 5z" fill="#17233F" />
                  <path d="M58 21c-4 9-2 17 4 22" fill="none" stroke="#17233F" strokeWidth="5" strokeLinecap="round" />
                  <path d="M69 30c2 2 5 2 7 0" fill="none" stroke="#4A2E26" strokeWidth="0.8" strokeLinecap="round" />
                  <circle cx="66" cy="24" r="0.8" fill="#17233F" />
                  <circle cx="73" cy="24" r="0.8" fill="#17233F" />
                  <path d="M68 38c-5 4-10 9-12 17M72 38c5 4 9 9 11 17" fill="none" stroke="#A66A4A" strokeWidth="2.2" />
                  <path d="M50 55c10-5 21-5 32 0l8 11H43z" fill="#B64B55" />
                  <path d="M56 48c7 5 16 5 23 0" fill="none" stroke="#C5A55A" strokeWidth="1.5" />

                  {/* Groom */}
                  <circle cx="112" cy="24" r="10" fill="#A66A4A" />
                  <path d="M102 22c0-9 7-14 14-10 5 3 7 8 6 13-5-4-13-5-20-3z" fill="#17233F" />
                  <path d="M109 30c2 2 5 2 7 0" fill="none" stroke="#4A2E26" strokeWidth="0.8" strokeLinecap="round" />
                  <circle cx="109" cy="24" r="0.8" fill="#17233F" />
                  <circle cx="116" cy="24" r="0.8" fill="#17233F" />
                  <path d="M99 38c-9 5-12 14-14 28h50c-2-14-7-23-17-28z" fill="#26385F" />
                  <path d="M112 38l-8 28h16z" fill="#F7F1E4" />
                  <path d="M112 38l-2 28" stroke="#C5A55A" strokeWidth="1" />
                  <path d="M99 43l-12 12M125 43l12 12" stroke="#A66A4A" strokeWidth="2.2" strokeLinecap="round" />

                  {/* Holding hands */}
                  <path d="M83 55c4-2 9-2 14 0" fill="none" stroke="#A66A4A" strokeWidth="3" strokeLinecap="round" />
                </svg>

                <span
                  style={{
                    marginTop: 0,
                    fontFamily: "var(--font-lora), serif",
                    fontSize: 10,
                    color: "#A88A4A",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                  }}
                >
                  28 &amp; 29 December 2026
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
                    marginTop: 36,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    style={{
                      fontFamily: "var(--font-great-vibes), cursive",
                      fontSize: 24,
                      color: "rgb(122, 31, 43)",
                      lineHeight: 1,
                      marginBottom: 0,
                    }}
                  >
                    To You and Your Family
                  </motion.span>

                  <motion.button
                    type="button"
                    onClick={handleSealTap}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    animate={{ boxShadow: ["0 8px 24px rgba(23,35,63,0.16)", "0 12px 32px rgba(197,165,90,0.28)", "0 8px 24px rgba(23,35,63,0.16)"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      minWidth: 180,
                      height: 52,
                      borderRadius: 999,
                      border: "1px solid rgba(197, 165, 90, 0.85)",
                      background: "linear-gradient(135deg, #872638 0%, #5F1724 68%, #3F1018 100%)",
                      color: "#FFF9EA",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      padding: "0 24px",
                      cursor: "pointer",
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 2.5,
                      textTransform: "uppercase",
                    }}
                    aria-label="Tap to open the wedding invitation"
                  >
                    <span>Tap to open</span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      →
                    </motion.span>
                  </motion.button>

                  <span
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 12,
                      color: "var(--navy)",
                      letterSpacing: 2,
                      textTransform: "uppercase",
                      opacity: 0.55,
                    }}
                  >
                    or Tap the seal to unveil the invitation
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

            {/* Fine ornamental frame inspired by a formal printed invitation */}
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                animate={{
                  y: [0, -18, 8, 0],
                  x: [0, i % 2 ? 8 : -8, 0],
                  rotate: [0, 180, 360],
                  opacity: [0.15, 0.75, 0.15],
                }}
                transition={{ duration: 5 + (i % 5), repeat: Infinity, delay: i * 0.16 }}
                style={{
                  position: "absolute",
                  left: `${7 + ((i * 37) % 86)}%`,
                  top: `${8 + ((i * 23) % 78)}%`,
                  width: i % 3 === 0 ? 7 : 3,
                  height: i % 3 === 0 ? 7 : 3,
                  borderRadius: i % 3 === 0 ? "50%" : "1px",
                  background: i % 4 === 0 ? "var(--navy)" : "var(--gold)",
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
