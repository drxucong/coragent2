"use client";

import { useEffect } from "react";

const specs = [
  { label: "Assembly Technologies", value: "SMT · THT · Mixed · BGA · SiP" },
  { label: "Component Package Size", value: "01005 (0.4mm × 0.2mm)" },
  { label: "Max Board Dimensions",   value: "610mm × 460mm" },
  { label: "PCB Layer Count",        value: "1 – 32 Layers" },
  { label: "Min Trace / Space",      value: "50μm / 50μm" },
  { label: "Min Drill Size",         value: "0.1mm Laser / 0.2mm Mech." },
  { label: "Surface Finish",         value: "HASL · ENIG · OSP · Imm Ag/Sn" },
  { label: "Solder Paste",           value: "Sn63Pb37 · SAC305 · Lead-Free" },
  { label: "Prototype Turnaround",   value: "24hr / 48hr / 5-Day" },
  { label: "Production Volume",      value: "1 – 1,000,000+ Units/Month" },
  { label: "Reflow Profiles",        value: "8-Zone Nitrogen Reflow" },
  { label: "Selective Solder",       value: "Laser-controlled Selective Wave" },
];

const capabilities = [
  { icon: "⬡", label: "SMT Assembly",      desc: "High-speed Fuji NXT lines" },
  { icon: "◈", label: "BGA Rework",         desc: "Precision BGA reballing" },
  { icon: "⬟", label: "X-Ray Inspection",   desc: "3D real-time AXI" },
  { icon: "◉", label: "AOI",                desc: "6-axis optical scan" },
  { icon: "◫", label: "Conformal Coating",  desc: "Selective parylene/acrylic" },
  { icon: "◬", label: "ICT Testing",        desc: "Flying probe & bed-of-nails" },
  { icon: "⬡", label: "Functional Testing", desc: "Custom JTAG & boundary-scan" },
  { icon: "◈", label: "Box Build",          desc: "Enclosure integration & cabling" },
];

const certs = ["IPC-A-610 Class III", "ISO 9001:2015", "IATF 16949", "AS9100D", "RoHS / REACH", "UL Registered"];

export default function CapabilitiesSection() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.07 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="capabilities"
      style={{ position: "relative", padding: "120px 0", background: "#040e1e", overflow: "hidden" }}
    >
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.35 }} />

      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <div className="reveal" style={{ marginBottom: "20px" }}>
            <span className="section-label">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <rect x="1" y="1" width="8" height="8" rx="1.5" stroke="#00d4ff" strokeWidth="1.2" />
                <path d="M3.5 5h3M5 3.5v3" stroke="#00d4ff" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Manufacturing Capabilities
            </span>
          </div>
          <h2 className="reveal delay-1" style={{
            fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
            fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.05, marginBottom: "16px",
          }}>
            <span style={{ color: "#ffffff" }}>World-Class</span>{" "}
            <span className="gradient-text">Production Capabilities</span>
          </h2>
          <p className="reveal delay-2" style={{ color: "#71717a", maxWidth: "520px", margin: "0 auto", lineHeight: 1.75 }}>
            State-of-the-art equipment paired with rigorous AI-assisted process
            control — from prototype to mass production without compromise.
          </p>
        </div>

        {/* Capability grid */}
        <div className="reveal" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "12px",
          marginBottom: "64px",
        }}>
          {capabilities.map((c, i) => (
            <div
              key={c.label}
              style={{
                display: "flex", alignItems: "center", gap: "14px",
                padding: "16px 20px",
                background: "#071424",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "10px",
                transition: "all 0.25s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(0,212,255,0.22)";
                el.style.background = "#0a1a2e";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(255,255,255,0.06)";
                el.style.background = "#071424";
                el.style.transform = "translateY(0)";
              }}
            >
              <span style={{
                width: "38px", height: "38px", borderRadius: "8px",
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1rem", flexShrink: 0, color: "#00d4ff",
              }}>
                {c.icon}
              </span>
              <div>
                <div style={{ fontWeight: 600, color: "#e4e4e7", fontSize: "0.85rem" }}>{c.label}</div>
                <div style={{ color: "#52525b", fontSize: "0.75rem" }}>{c.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Specs table */}
        <div className="reveal" style={{
          background: "#060f1e",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px",
          overflow: "hidden",
          marginBottom: "48px",
          boxShadow: "0 40px 80px rgba(0,0,0,0.45)",
        }}>
          {/* Header */}
          <div style={{
            padding: "18px 28px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(0,212,255,0.03)",
            display: "flex", alignItems: "center", gap: "10px",
          }}>
            <div style={{
              width: "8px", height: "8px", borderRadius: "50%",
              background: "#00d4ff", boxShadow: "0 0 8px #00d4ff",
            }} />
            <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#00d4ff", letterSpacing: "0.08em" }}>
              TECHNICAL SPECIFICATIONS
            </span>
          </div>

          {/* Rows */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }} className="spec-grid">
            {specs.map((s, i) => (
              <div
                key={s.label}
                className="spec-row"
                style={{
                  padding: "18px 28px",
                  borderBottom: i < specs.length - 2 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  display: "flex", flexDirection: "column", gap: "4px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(0,212,255,0.03)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "transparent";
                }}
              >
                <span style={{
                  fontSize: "0.7rem", color: "#52525b", fontWeight: 500,
                  letterSpacing: "0.05em", textTransform: "uppercase",
                }}>
                  {s.label}
                </span>
                <span style={{
                  fontSize: "0.9rem", fontWeight: 600, color: "#e4e4e7",
                  fontFamily: "var(--font-geist-mono)",
                }}>
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
          {certs.map((c) => (
            <span
              key={c}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "rgba(245,158,11,0.05)",
                border: "1px solid rgba(245,158,11,0.15)",
                borderRadius: "8px", padding: "8px 16px",
                fontSize: "0.8rem", fontWeight: 600, color: "#a1a1aa",
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1L7.25 4.25H10.5L7.75 6.25 9 9.5 6 7.5 3 9.5 4.25 6.25 1.5 4.25h3.25L6 1z"
                  stroke="#f59e0b" strokeWidth="1" fill="none" strokeLinejoin="round" />
              </svg>
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
