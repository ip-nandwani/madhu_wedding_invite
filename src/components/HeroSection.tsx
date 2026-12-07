"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import coupleCaricature from "@/app/Gemini_Generated_Image_g9hfymg9hfymg9hf.png";

function MandalaPattern() {
  const petals = 12;
  const layers = [
    { r: 80, count: 12 },
    { r: 60, count: 8 },
    { r: 40, count: 6 },
  ];

  return (
    <svg
      viewBox="0 0 200 200"
      className="animate-spin-slow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] md:w-[600px] md:h-[600px] opacity-[0.08] pointer-events-none"
      fill="none"
      stroke="#C5A55A"
      strokeWidth="0.4"
    >
      <circle cx="100" cy="100" r="90" />
      <circle cx="100" cy="100" r="70" />
      <circle cx="100" cy="100" r="50" />
      <circle cx="100" cy="100" r="30" />
      {layers.map((layer, li) =>
        Array.from({ length: layer.count }).map((_, i) => {
          const angle = (360 / layer.count) * i;
          const rad = (angle * Math.PI) / 180;
          const x = 100 + layer.r * Math.cos(rad);
          const y = 100 + layer.r * Math.sin(rad);
          return (
            <g key={`${li}-${i}`}>
              <circle cx={x} cy={y} r="8" />
              <line x1="100" y1="100" x2={100 + 90 * Math.cos(rad)} y2={100 + 90 * Math.sin(rad)} />
            </g>
          );
        })
      )}
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        const rad = (angle * Math.PI) / 180;
        const cx1 = 100 + 20 * Math.cos(rad + 0.3);
        const cy1 = 100 + 20 * Math.sin(rad + 0.3);
        const cx2 = 100 + 20 * Math.cos(rad - 0.3);
        const cy2 = 100 + 20 * Math.sin(rad - 0.3);
        const ex = 100 + 45 * Math.cos(rad);
        const ey = 100 + 45 * Math.sin(rad);
        return (
          <path
            key={`petal-${i}`}
            d={`M100,100 C${cx1},${cy1} ${cx1},${cy1} ${ex},${ey} C${cx2},${cy2} ${cx2},${cy2} 100,100`}
          />
        );
      })}
    </svg>
  );
}

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculate = () => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calculate();
    const id = setInterval(calculate, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

const charVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.6, ease: "easeOut" as const },
  }),
};

function StaggeredText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={charVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="inline-block"
          style={char === " " ? { width: "0.3em" } : undefined}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

const weddingDate = new Date("2026-12-29T14:00:00+05:30");

export default function HeroSection() {
  const { days, hours, minutes, seconds } = useCountdown(weddingDate);

  const countdownUnits = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <section
      className="watercolor-bg"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "5rem 1.5rem 4rem",
        overflow: "hidden",
      }}
    >
      <MandalaPattern />

      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", maxWidth: 600 }}>

        {/* Couple caricature */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "relative",
            width: "min(340px, 82vw)",
            marginBottom: 28,
            padding: 10,
            borderRadius: 220,
            background: "linear-gradient(145deg, rgba(255,253,247,0.98), rgba(248,241,223,0.92))",
            border: "1px solid rgba(197,165,90,0.42)",
            boxShadow: "0 24px 60px rgba(95,23,36,0.12), 0 8px 24px rgba(197,165,90,0.12)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 5,
              borderRadius: 220,
              border: "1px solid rgba(122,31,43,0.18)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
          <Image
            src={coupleCaricature}
            alt="Illustrated portrait of Madhu and Surendra"
            width={1024}
            height={1536}
            priority
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: 210,
              objectFit: "cover",
            }}
          />
        </motion.div>

        {/* Names */}
        <h1
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(3rem, 8vw, 5.5rem)",
            fontWeight: 600,
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          <StaggeredText text="Madhu" className="gold-shimmer" />
          <motion.span
            style={{
              fontFamily: "var(--font-great-vibes), cursive",
              color: "var(--gold)",
              fontSize: "0.5em",
              display: "inline-block",
              margin: "0 12px",
            }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
          >
            &amp;
          </motion.span>
          <StaggeredText text="Surendra" className="gold-shimmer" />
        </h1>

        {/* Hindi text */}
        <motion.p
          style={{
            fontFamily: "var(--font-tiro), serif",
            fontSize: "1.6rem",
            color: "var(--rose)",
            marginBottom: 48,
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          शुभ विवाह
        </motion.p>

        {/* Parents */}
        <motion.div
          style={{
            marginBottom: 48,
            maxWidth: 480,
            fontFamily: "var(--font-poppins), sans-serif",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p style={{ fontSize: "0.8rem", letterSpacing: 3, textTransform: "uppercase", color: "var(--rose)", marginBottom: 16 }}>
            With the blessings of their beloved parents
          </p>
          <p style={{ fontSize: "1rem", fontWeight: 500, color: "var(--brown)", marginBottom: 6, lineHeight: 1.6 }}>
            Mrs. Varsha &amp; Mr. Narendra Nandwani
          </p>
          <p style={{ fontSize: "0.85rem", color: "var(--brown)", opacity: 0.7, marginBottom: 6, lineHeight: 1.6 }}>
            Smt. Sushila Devi &amp; Shri Shyamlal Nandwani
          </p>
          <p style={{ color: "var(--gold)", fontFamily: "var(--font-great-vibes), cursive", fontSize: "1.1rem", marginBottom: 6 }}>
            &amp;
          </p>
          <p style={{ fontSize: "1rem", fontWeight: 500, color: "var(--brown)", marginBottom: 16, lineHeight: 1.6 }}>
            Mrs. Rekha &amp; Mr. Harish Kumar Hotwani
          </p>
          <p style={{ fontSize: "0.8rem", letterSpacing: 1, color: "var(--rose)", lineHeight: 1.8 }}>
            request the pleasure of your company at the wedding celebration of their children
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, marginBottom: 20 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {countdownUnits.map((unit) => (
            <div
              key={unit.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                minWidth: 68,
                padding: "14px 16px 10px",
                borderRadius: 12,
                background: "rgba(253, 248, 244, 0.7)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(197, 165, 90, 0.2)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "2rem",
                  fontWeight: 600,
                  color: "var(--gold)",
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {String(unit.value).padStart(2, "0")}
              </span>
              <span
                style={{
                  marginTop: 4,
                  fontSize: "0.6rem",
                  fontWeight: 500,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "var(--rose)",
                  fontFamily: "var(--font-lora), serif",
                }}
              >
                {unit.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div style={{ position: "absolute", bottom: 32, left: 0, right: 0 }}>
        <div className="section-divider" />
      </div>
    </section>
  );
}
