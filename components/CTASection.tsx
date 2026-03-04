"use client";

import { useState } from "react";

export default function CTASection() {
  const [hoverPrimary, setHoverPrimary] = useState(false);
  const [hoverSecondary, setHoverSecondary] = useState(false);

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#020c1b",
        padding: "140px 48px",
      }}
    >
      {/* Dramatic radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,255,0.07) 0%, rgba(139,92,246,0.04) 45%, transparent 75%)",
          pointerEvents: "none",
        }}
      />

      {/* Grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black, transparent)",
        }}
      />

      {/* Corner circuit decorations */}
      <svg
        style={{ position: "absolute", top: 0, left: 0, opacity: 0.15, pointerEvents: "none" }}
        width="260" height="260" viewBox="0 0 260 260" fill="none"
      >
        <path d="M0 80h40v40h40v-40h60V0" stroke="#00d4ff" strokeWidth="1"/>
        <path d="M0 130h20v20h20" stroke="#00d4ff" strokeWidth="1"/>
        <circle cx="80" cy="80" r="4" fill="#00d4ff"/>
        <circle cx="40" cy="80" r="2" fill="#00d4ff" opacity="0.5"/>
        <path d="M100 0v40h40" stroke="#8b5cf6" strokeWidth="1" opacity="0.6"/>
      </svg>

      <svg
        style={{ position: "absolute", bottom: 0, right: 0, opacity: 0.15, pointerEvents: "none", transform: "rotate(180deg)" }}
        width="260" height="260" viewBox="0 0 260 260" fill="none"
      >
        <path d="M0 80h40v40h40v-40h60V0" stroke="#8b5cf6" strokeWidth="1"/>
        <path d="M0 130h20v20h20" stroke="#8b5cf6" strokeWidth="1"/>
        <circle cx="80" cy="80" r="4" fill="#8b5cf6"/>
        <circle cx="40" cy="80" r="2" fill="#8b5cf6" opacity="0.5"/>
        <path d="M100 0v40h40" stroke="#00d4ff" strokeWidth="1" opacity="0.6"/>
      </svg>

      {/* Content */}
      <div
        style={{
          position: "relative",
          maxWidth: 820,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Label */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(0,212,255,0.08)",
            border: "1px solid rgba(0,212,255,0.25)",
            borderRadius: 999,
            padding: "6px 20px",
            marginBottom: 36,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#00d4ff",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.15em",
              color: "#00d4ff",
            }}
          >
            START YOUR PROJECT
          </span>
        </div>

        {/* Headline */}
        <h2
          style={{
            fontSize: "clamp(2.8rem, 6vw, 5rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "#fff",
            marginBottom: 28,
          }}
        >
          From Concept to{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #00d4ff 0%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Certified Hardware.
          </span>
          <br />
          In Record Time.
        </h2>

        {/* Sub */}
        <p
          style={{
            fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
            color: "#94a3b8",
            lineHeight: 1.75,
            maxWidth: 600,
            margin: "0 auto 52px",
          }}
        >
          Share your requirements with our engineering team and receive a
          detailed proposal — including BOM, timeline, and pricing — within
          24 hours.
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            flexWrap: "wrap",
            marginBottom: 60,
          }}
        >
          <button
            onMouseEnter={() => setHoverPrimary(true)}
            onMouseLeave={() => setHoverPrimary(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: hoverPrimary
                ? "#00bfe6"
                : "#00d4ff",
              color: "#020c1b",
              fontWeight: 800,
              fontSize: "1rem",
              letterSpacing: "0.02em",
              border: "none",
              borderRadius: 10,
              padding: "16px 36px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: hoverPrimary
                ? "0 0 40px rgba(0,212,255,0.5), 0 8px 24px rgba(0,212,255,0.25)"
                : "0 0 20px rgba(0,212,255,0.25), 0 4px 16px rgba(0,0,0,0.2)",
              transform: hoverPrimary ? "translateY(-2px)" : "none",
            }}
          >
            Request a Quote
            <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
            </svg>
          </button>

          <button
            onMouseEnter={() => setHoverSecondary(true)}
            onMouseLeave={() => setHoverSecondary(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "transparent",
              color: hoverSecondary ? "#fff" : "#94a3b8",
              fontWeight: 700,
              fontSize: "1rem",
              border: `1px solid ${hoverSecondary ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.12)"}`,
              borderRadius: 10,
              padding: "16px 36px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              transform: hoverSecondary ? "translateY(-2px)" : "none",
            }}
          >
            <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            Talk to an Engineer
          </button>
        </div>

        {/* Certification strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
            flexWrap: "wrap",
          }}
        >
          {[
            "IPC Class III",
            "ISO 9001:2015",
            "AS9100D",
            "IATF 16949",
            "RoHS Compliant",
          ].map((cert, i) => (
            <div key={cert} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                <span
                  style={{
                    width: 1,
                    height: 14,
                    background: "rgba(255,255,255,0.1)",
                    margin: "0 16px",
                    flexShrink: 0,
                  }}
                />
              )}
              <span
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "#4a6080",
                }}
              >
                {cert}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
