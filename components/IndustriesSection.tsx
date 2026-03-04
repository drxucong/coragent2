"use client";

import { useState } from "react";

const industries = [
  {
    name: "Aerospace & Defense",
    desc: "Flight-critical assemblies, avionics, and weapons-system electronics built to MIL-SPEC and AS9100D requirements with full ITAR compliance.",
    cert: "AS9100D · ITAR",
    color: "#00d4ff",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <path d="M24 4L8 20h6v20h20V20h6L24 4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none"/>
        <path d="M16 20v8M32 20v8M20 40v-8h8v8" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="24" cy="24" r="3" fill="currentColor" opacity="0.6"/>
        <path d="M4 36h6M38 36h6M24 4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Medical Devices",
    desc: "Class II & III medical electronics with full component traceability, documented risk management, and sterilization-compatible materials.",
    cert: "ISO 13485 · FDA 21 CFR",
    color: "#8b5cf6",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="8" y="8" width="32" height="32" rx="6" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M24 16v16M16 24h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="2" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
  },
  {
    name: "Automotive Electronics",
    desc: "ECUs, ADAS modules, and EV battery management systems assembled to AEC-Q100 component grades and IATF 16949 process quality.",
    cert: "IATF 16949 · AEC-Q100",
    color: "#00e5aa",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="6" y="16" width="36" height="20" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="14" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="34" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M10 16l4-8h20l4 8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M19 36h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="20" y="20" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6"/>
      </svg>
    ),
  },
  {
    name: "Industrial IoT",
    desc: "Rugged embedded systems, edge computing hardware, and smart sensor arrays engineered for harsh industrial environments and 24/7 uptime.",
    cert: "IEC 61508 · IPC Class III",
    color: "#f59e0b",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="14" y="14" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="18" y="18" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5"/>
        <path d="M8 24h6M34 24h6M24 8v6M24 34v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 11l4 4M33 11l-4 4M11 37l4-4M33 37l-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      </svg>
    ),
  },
  {
    name: "5G & Telecom",
    desc: "High-frequency RF PCBAs, mmWave antenna arrays, and base station hardware using advanced laminates and precision fine-pitch assembly.",
    cert: "IPC Class III · REACH",
    color: "#2171e8",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <path d="M24 36V28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M18 32c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M12 26c0-6.6 5.4-12 12-12s12 5.4 12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M6 20c0-9.9 8.1-18 18-18s18 8.1 18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4"/>
        <circle cx="24" cy="38" r="2" fill="currentColor"/>
      </svg>
    ),
  },
  {
    name: "Consumer Electronics",
    desc: "High-volume consumer products with DFM-optimized layouts, rapid NPI cycles, and multi-region compliance certification management.",
    cert: "RoHS · REACH · CE · FCC",
    color: "#e879f9",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="8" y="12" width="32" height="22" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M16 34v4M32 34v4M12 38h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <rect x="13" y="17" width="22" height="12" rx="1" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="24" cy="23" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.7"/>
        <path d="M18 23h3M27 23h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
];

export default function IndustriesSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="industries"
      style={{
        background: "#030f1f",
        padding: "120px 0 100px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* subtle grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px", position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(0,212,255,0.07)",
              border: "1px solid rgba(0,212,255,0.2)",
              borderRadius: 999,
              padding: "6px 18px",
              marginBottom: 24,
            }}
          >
            <span style={{ fontSize: 10, color: "#00d4ff" }}>◆</span>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: "#00d4ff" }}>
              INDUSTRIES SERVED
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            Built for the World&apos;s Most{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00d4ff, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Demanding Applications
            </span>
          </h2>

          <p
            style={{
              fontSize: "clamp(1rem, 1.5vw, 1.15rem)",
              color: "#94a3b8",
              maxWidth: 580,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            From single-unit prototypes to million-piece production runs — across
            the industries where failure is not an option.
          </p>
        </div>

        {/* 6-card grid */}
        <div
          className="industries-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
        >
          {industries.map((ind, i) => (
            <div
              key={ind.name}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background:
                  hovered === i
                    ? `linear-gradient(145deg, ${ind.color}10, #071424)`
                    : "linear-gradient(145deg, #071424, #060f1c)",
                border: `1px solid ${hovered === i ? ind.color + "40" : "rgba(255,255,255,0.06)"}`,
                borderRadius: 16,
                padding: "36px 32px",
                cursor: "default",
                transition: "all 0.3s ease",
                boxShadow:
                  hovered === i
                    ? `0 0 40px ${ind.color}18, 0 8px 32px rgba(0,0,0,0.4)`
                    : "0 4px 20px rgba(0,0,0,0.2)",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 14,
                  background:
                    hovered === i ? `${ind.color}18` : "rgba(255,255,255,0.04)",
                  border: `1px solid ${hovered === i ? ind.color + "30" : "rgba(255,255,255,0.06)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 24,
                  color: hovered === i ? ind.color : "#64748b",
                  transition: "all 0.3s ease",
                }}
              >
                {ind.icon}
              </div>

              {/* Name */}
              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: hovered === i ? "#fff" : "#e2e8f0",
                  marginBottom: 12,
                  transition: "color 0.3s ease",
                }}
              >
                {ind.name}
              </h3>

              {/* Desc */}
              <p
                style={{
                  fontSize: "0.87rem",
                  color: "#64748b",
                  lineHeight: 1.7,
                  marginBottom: 20,
                }}
              >
                {ind.desc}
              </p>

              {/* Cert badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: `${ind.color}0d`,
                  border: `1px solid ${ind.color}25`,
                  borderRadius: 6,
                  padding: "4px 10px",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: ind.color,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    color: ind.color,
                    fontFamily: "var(--font-mono, monospace)",
                  }}
                >
                  {ind.cert}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
