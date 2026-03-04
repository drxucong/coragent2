"use client";

import { useEffect } from "react";

const steps = [
  {
    num: "01", color: "#00d4ff",
    title: "AI Design Brief",
    desc: "Submit requirements in natural language. Our AI ingests specs, constraints, and target cost to model your intent.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="22" height="22" rx="4" stroke="#00d4ff" strokeWidth="1.5" />
        <path d="M8 10h12M8 14h8M8 18h6" stroke="#00d4ff" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02", color: "#8b5cf6",
    title: "Autonomous Design",
    desc: "Corgent AI generates schematics, selects components, routes PCB, runs DRC/DFM — hours, not weeks.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#8b5cf6" strokeWidth="1.5" />
        <circle cx="14" cy="14" r="4.5" stroke="#8b5cf6" strokeWidth="1.2" />
        <circle cx="14" cy="14" r="1.5" fill="#8b5cf6" />
        <path d="M14 4v4M14 20v4M4 14h4M20 14h4" stroke="#8b5cf6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    num: "03", color: "#00e5aa",
    title: "Engineering Review",
    desc: "Senior engineers validate AI outputs against IPC standards and client requirements with AI-assisted review tools.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="12" cy="12" r="7.5" stroke="#00e5aa" strokeWidth="1.5" />
        <path d="M18 18l5 5" stroke="#00e5aa" strokeWidth="2" strokeLinecap="round" />
        <path d="M9 12l2.5 2.5L15 8.5" stroke="#00e5aa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "04", color: "#f59e0b",
    title: "Precision Assembly",
    desc: "Verified Gerbers enter AI-scheduled production lines. Automated kitting, optimized reflow profiling, real-time control.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="9" width="20" height="13" rx="2" stroke="#f59e0b" strokeWidth="1.5" />
        <rect x="9" y="5" width="10" height="5" rx="1" stroke="#f59e0b" strokeWidth="1.2" />
        <circle cx="10" cy="15.5" r="2.5" fill="#f59e0b" opacity="0.5" />
        <circle cx="18" cy="15.5" r="2.5" fill="#f59e0b" opacity="0.5" />
      </svg>
    ),
  },
  {
    num: "05", color: "#00d4ff",
    title: "Multi-Stage QC",
    desc: "Every board passes AOI, 3D X-ray, ICT, and functional test. AI vision flags micro-defects invisible to humans.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3l10 5v8c0 5.5-4 10-10 11.5C8 25.5 4 21 4 16V8l10-5z" stroke="#00d4ff" strokeWidth="1.5" fill="none" />
        <path d="M10 14l3 3 5-5" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ProcessSection() {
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
      id="process"
      style={{ position: "relative", padding: "120px 0", background: "#040e1e", overflow: "hidden" }}
    >
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />

      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <div className="reveal" style={{ marginBottom: "20px" }}>
            <span className="section-label">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1.5 5h2l1.5-3 2 6 1.5-3H9" stroke="#00d4ff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Intelligent Workflow
            </span>
          </div>
          <h2 className="reveal delay-1" style={{
            fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
            fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.05, marginBottom: "16px",
          }}>
            <span style={{ color: "#ffffff" }}>From Idea to</span>{" "}
            <span className="gradient-text">Production</span>
            <br />
            <span style={{ color: "#ffffff" }}>in Record Time</span>
          </h2>
          <p className="reveal delay-2" style={{ color: "#71717a", maxWidth: "500px", margin: "0 auto", lineHeight: 1.75 }}>
            AI automation compresses every stage of the product development lifecycle —
            slashing time-to-market without sacrificing quality.
          </p>
        </div>

        {/* Step cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "2px",
          position: "relative",
        }}
          className="steps-grid"
        >
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className={`reveal delay-${idx + 1}`}
              style={{
                position: "relative",
                padding: "36px 24px 32px",
                background: "#060f1e",
                border: "1px solid rgba(255,255,255,0.06)",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = `rgba(${step.color === "#00d4ff" ? "0,212,255" : step.color === "#8b5cf6" ? "139,92,246" : step.color === "#00e5aa" ? "0,229,170" : "245,158,11"},0.3)`;
                el.style.background = "#0a1930";
                el.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5)`;
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(255,255,255,0.06)";
                el.style.background = "#060f1e";
                el.style.boxShadow = "none";
                el.style.transform = "translateY(0)";
              }}
            >
              {/* Step number */}
              <div style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.65rem", fontWeight: 800,
                color: `${step.color}60`, letterSpacing: "0.12em", marginBottom: "18px",
              }}>
                STEP {step.num}
              </div>

              {/* Colored top bar */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0,
                height: "2px",
                background: `linear-gradient(90deg, ${step.color}, transparent)`,
                opacity: 0.6,
              }} />

              {/* Icon */}
              <div style={{
                width: "52px", height: "52px", borderRadius: "12px",
                background: `${step.color}0e`,
                border: `1px solid ${step.color}20`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "20px",
              }}>
                {step.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: "0.975rem", fontWeight: 800,
                color: "#ffffff", marginBottom: "10px", lineHeight: 1.3,
              }}>
                {step.title}
              </h3>

              <p style={{ fontSize: "0.8rem", color: "#71717a", lineHeight: 1.7 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline summary bar */}
        <div
          className="reveal"
          style={{
            marginTop: "40px",
            padding: "28px 40px",
            background: "#060f1e",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "12px",
            display: "flex", alignItems: "center",
            justifyContent: "space-around",
            flexWrap: "wrap", gap: "24px",
          }}
        >
          {[
            { label: "Design Phase",       time: "Hours → Days",   color: "#00d4ff" },
            { label: "Engineering Review", time: "1–2 Days",        color: "#8b5cf6" },
            { label: "PCBA Production",    time: "24hr Prototype",  color: "#00e5aa" },
            { label: "Test & Verify",      time: "Same Day",        color: "#f59e0b" },
            { label: "Delivery",           time: "Door-to-Door",    color: "#00d4ff" },
          ].map((t, i) => (
            <div key={t.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1rem", fontWeight: 800, color: t.color, marginBottom: "4px", letterSpacing: "-0.01em" }}>
                {t.time}
              </div>
              <div style={{ fontSize: "0.72rem", color: "#4a6080", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
