"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PETAL_COUNT = 8;

function buildPetalPath(index: number, total: number): string {
  const angle = (index / total) * Math.PI * 2;
  const cx = 100;
  const cy = 100;
  const outerR = 42;
  const innerR = 18;
  const spread = Math.PI / total;

  const x1 = cx + Math.cos(angle - spread) * innerR;
  const y1 = cy + Math.sin(angle - spread) * innerR;
  const xOuter = cx + Math.cos(angle) * outerR;
  const yOuter = cy + Math.sin(angle) * outerR;
  const x2 = cx + Math.cos(angle + spread) * innerR;
  const y2 = cy + Math.sin(angle + spread) * innerR;

  const cp1x = cx + Math.cos(angle - spread * 0.5) * outerR * 0.75;
  const cp1y = cy + Math.sin(angle - spread * 0.5) * outerR * 0.75;
  const cp2x = cx + Math.cos(angle + spread * 0.5) * outerR * 0.75;
  const cp2y = cy + Math.sin(angle + spread * 0.5) * outerR * 0.75;

  return `M ${cx} ${cy} L ${x1} ${y1} Q ${cp1x} ${cp1y} ${xOuter} ${yOuter} Q ${cp2x} ${cp2y} ${x2} ${y2} Z`;
}

function RangoliSVG({ animate }: { animate: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", maxWidth: 200, maxHeight: 200 }}
    >
      {/* Outer circle */}
      <circle
        cx="100"
        cy="100"
        r="48"
        stroke="var(--gold)"
        strokeWidth="0.8"
        strokeDasharray="302"
        strokeDashoffset={animate ? 0 : 302}
        style={{
          transition: "stroke-dashoffset 3s ease-in-out",
        }}
        opacity="0.5"
      />
      {/* Inner circle */}
      <circle
        cx="100"
        cy="100"
        r="22"
        stroke="var(--gold)"
        strokeWidth="0.6"
        strokeDasharray="138"
        strokeDashoffset={animate ? 0 : 138}
        style={{
          transition: "stroke-dashoffset 2.5s ease-in-out 0.3s",
        }}
        opacity="0.4"
      />
      {/* Petals */}
      {Array.from({ length: PETAL_COUNT }).map((_, i) => {
        const d = buildPetalPath(i, PETAL_COUNT);
        const totalLength = 260;
        return (
          <path
            key={i}
            d={d}
            stroke="var(--gold)"
            strokeWidth="0.7"
            fill="none"
            strokeDasharray={totalLength}
            strokeDashoffset={animate ? 0 : totalLength}
            style={{
              transition: `stroke-dashoffset 3s ease-in-out ${0.15 * i}s`,
            }}
            opacity="0.55"
          />
        );
      })}
      {/* Connecting arcs between petals */}
      {Array.from({ length: PETAL_COUNT }).map((_, i) => {
        const angle1 = (i / PETAL_COUNT) * Math.PI * 2;
        const angle2 = ((i + 1) / PETAL_COUNT) * Math.PI * 2;
        const midAngle = (angle1 + angle2) / 2;
        const r = 36;
        const arcR = 30;
        const x1 = 100 + Math.cos(angle1) * r;
        const y1 = 100 + Math.sin(angle1) * r;
        const x2 = 100 + Math.cos(angle2) * r;
        const y2 = 100 + Math.sin(angle2) * r;
        const cpx = 100 + Math.cos(midAngle) * arcR;
        const cpy = 100 + Math.sin(midAngle) * arcR;
        const d = `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`;
        const segLen = 50;
        return (
          <path
            key={`arc-${i}`}
            d={d}
            stroke="var(--gold)"
            strokeWidth="0.5"
            fill="none"
            strokeDasharray={segLen}
            strokeDashoffset={animate ? 0 : segLen}
            style={{
              transition: `stroke-dashoffset 2s ease-in-out ${1.2 + 0.1 * i}s`,
            }}
            opacity="0.35"
          />
        );
      })}
      {/* Center dot */}
      <circle
        cx="100"
        cy="100"
        r="3"
        fill="var(--gold)"
        opacity={animate ? 0.6 : 0}
        style={{
          transition: "opacity 0.8s ease-in-out 2.5s",
        }}
      />
    </svg>
  );
}

export default function Footer() {
  const rangoliRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rangoliRef, { once: true, amount: 0.4 });

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer
      style={{
        background: "var(--ivory)",
        padding: "5rem 1.5rem 3rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span
          style={{
            fontFamily: "var(--font-great-vibes), cursive",
            fontSize: "clamp(2.5rem, 7vw, 4rem)",
            color: "var(--gold)",
            display: "block",
            lineHeight: 1.2,
          }}
        >
          #MnLForever
        </span>
        <p
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.8rem",
            color: "var(--brown)",
            opacity: 0.55,
            marginTop: "0.5rem",
            letterSpacing: 0.5,
          }}
        >
          Share your moments with us
        </p>
      </motion.div>

      <div
        ref={rangoliRef}
        style={{
          margin: "3rem 0",
          width: 200,
          height: 200,
        }}
      >
        <RangoliSVG animate={inView} />
      </div>

      <p
        style={{
          fontFamily: "var(--font-poppins), sans-serif",
          fontSize: "0.75rem",
          color: "var(--brown)",
          opacity: 0.4,
          marginBottom: "2rem",
        }}
      >
        Made with love
      </p>

      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        style={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          border: "1.5px solid var(--gold)",
          background: "transparent",
          color: "var(--gold)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.3s ease",
          marginBottom: "1rem",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--gold)";
          e.currentTarget.style.color = "var(--ivory)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "var(--gold)";
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </footer>
  );
}
