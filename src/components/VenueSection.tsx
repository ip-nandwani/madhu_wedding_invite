"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

function MapPinIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14M5 17a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1h1.5l1.5-3h9l1.5 3H19a1 1 0 0 1 1 1v6a2 2 0 0 1-2 2M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0" />
    </svg>
  );
}

function PlaneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

export default function VenueSection() {
  return (
    <section
      className="watercolor-bg"
      style={{
        padding: "6rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="gold-gradient"
        style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
          fontWeight: 700,
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        Venue &amp; Directions
      </motion.h2>
      <div className="section-divider" style={{ marginBottom: 48 }} />

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        gap: 24,
        width: "100%",
        maxWidth: 720,
        marginBottom: 32,
      }}>
        {/* Indore */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-card"
          style={{
            borderRadius: 20,
            padding: "2.5rem 2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
          }}
        >
          <div style={{ color: "var(--gold)", marginBottom: 4 }}><MapPinIcon /></div>
          <h3 style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "var(--brown)",
          }}>
            Guru Nanak Niwas
          </h3>
          <p style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.85rem",
            color: "var(--brown)",
            opacity: 0.65,
            lineHeight: 1.7,
          }}>
            Manik Bagh Road, Indore
          </p>
          <span style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.7rem",
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "var(--rose)",
            fontWeight: 500,
          }}>
            10th July Events
          </span>
          <a
            href="https://www.google.com/maps/search/Guru+Nanak+Niwas+Manik+Bagh+Road+Indore"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "10px 24px",
              borderRadius: 999,
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              fontFamily: "var(--font-poppins), sans-serif",
              fontSize: "0.78rem",
              fontWeight: 500,
              textDecoration: "none",
              background: "rgba(197, 165, 90, 0.06)",
              transition: "all 0.3s ease",
            }}
          >
            Get Directions
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </motion.div>

        {/* Bhopal placeholder */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-card"
          style={{
            borderRadius: 20,
            padding: "2.5rem 2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 12,
            opacity: 0.7,
          }}
        >
          <div style={{ color: "var(--rose)", opacity: 0.4 }}><MapPinIcon /></div>
          <h3 style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "var(--brown)",
            opacity: 0.55,
          }}>
            Bhopal Venue
          </h3>
          <p style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.85rem",
            color: "var(--brown)",
            opacity: 0.4,
            lineHeight: 1.7,
          }}>
            Venue details coming soon
          </p>
          <span style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.7rem",
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "var(--lavender)",
            fontWeight: 500,
            opacity: 0.5,
          }}>
            Stay tuned
          </span>
        </motion.div>
      </div>

      {/* Travel info */}
      <motion.div
        custom={2}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="glass-card"
        style={{
          borderRadius: 20,
          padding: "2.25rem 2rem",
          width: "100%",
          maxWidth: 720,
          textAlign: "center",
        }}
      >
        <h4 style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "1.3rem",
          fontWeight: 600,
          color: "var(--brown)",
          marginBottom: 20,
        }}>
          Travel Information
        </h4>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 24, flexWrap: "wrap", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--brown)", fontSize: "0.85rem" }}>
            <span style={{ color: "var(--gold)" }}><CarIcon /></span>
            ~195 km · ~3.5 hrs by road
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--brown)", fontSize: "0.85rem" }}>
            <span style={{ color: "var(--gold)" }}><PlaneIcon /></span>
            ~30 min flight
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.8rem", color: "var(--brown)", opacity: 0.65, lineHeight: 1.8, marginBottom: 20 }}>
          <p><strong style={{ fontWeight: 500, opacity: 1 }}>Indore:</strong> Devi Ahilya Bai Holkar Airport (IDR)</p>
          <p><strong style={{ fontWeight: 500, opacity: 1 }}>Bhopal:</strong> Raja Bhoj Airport (BHO)</p>
        </div>

        <div style={{
          padding: "14px 20px",
          borderRadius: 12,
          background: "rgba(197, 165, 90, 0.06)",
          border: "1px dashed rgba(197, 165, 90, 0.25)",
        }}>
          <p style={{
            fontSize: "0.8rem",
            color: "var(--brown)",
            fontStyle: "italic",
            lineHeight: 1.7,
          }}>
            We recommend guests traveling from Indore plan departure on the morning of 11th July
          </p>
        </div>
      </motion.div>
    </section>
  );
}
