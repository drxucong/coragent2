"use client";

import { useEffect, useRef, useState } from "react";

function useCounter(target: number, duration = 2000, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(id); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(id);
  }, [target, duration, active]);
  return count;
}

const pillars = [
  {
    title: "AI-Augmented Engineering",
    desc: "Purpose-trained on millions of real electronics designs — not adapted from generic LLMs. Domain-specific intelligence that genuinely understands circuit design and manufacturing.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" stroke="#00d4ff" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="5.5" stroke="#00d4ff" strokeWidth="1.2" opacity="0.5" />
        <circle cx="16" cy="16" r="2" fill="#00d4ff" />
        <path d="M16 5v4M16 23v4M5 16h4M23 16h4" stroke="#00d4ff" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      </svg>
    ), color: "#00d4ff",
  },
  {
    title: "Uncompromising Quality",
    desc: "IPC Class III, AS9100D aerospace certification, and zero-defect manufacturing culture — from paste printing to final functional test, on every single board.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3l10.5 5v8.5c0 7-5 12-10.5 14C10.5 28.5 5.5 23.5 5.5 16.5V8L16 3z"
          stroke="#f59e0b" strokeWidth="1.5" fill="none" />
        <path d="M11 16l4 4 7-7" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ), color: "#f59e0b",
  },
  {
    title: "Unlimited Scalability",
    desc: "Single-unit prototypes to million-piece production runs on the same validated platform. No re-qualification, no re-engineering — the same quality at every volume.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="11" height="11" rx="2" stroke="#8b5cf6" strokeWidth="1.5" />
        <rect x="18" y="3" width="11" height="11" rx="2" stroke="#8b5cf6" strokeWidth="1.2" opacity="0.6" />
        <rect x="3" y="18" width="11" height="11" rx="2" stroke="#8b5cf6" strokeWidth="1.2" opacity="0.6" />
        <rect x="18" y="18" width="11" height="11" rx="2" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <path d="M14 8.5h4M21.5 14v4M8.5 14v4M14 21.5h4" stroke="#8b5cf6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>
    ), color: "#8b5cf6",
  },
  {
    title: "Full Vertical Integration",
    desc: "Design, BOM sourcing, fabrication, assembly, and test under one roof. Complete supply-chain visibility and accountability on every board we produce.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4v24M9 11l7-7 7 7M9 21l7 7 7-7" stroke="#00e5aa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="3" stroke="#00e5aa" strokeWidth="1.2" />
      </svg>
    ), color: "#00e5aa",
  },
];

export default function WhySection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  const c1 = useCounter(50,   2000, statsVisible);
  const c2 = useCounter(998,  2000, statsVisible);
  const c3 = useCounter(10,   1500, statsVisible);
  const c4 = useCounter(24,   1500, statsVisible);

  useEffect(() => {
    const statsEl = statsRef.current;
    if (!statsEl) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setStatsVisible(true); obs.disconnect(); } },
      { threshold: 0.4 }
    );
    obs.observe(statsEl);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      style={{ position: "relative", padding: "120px 0", background: "#020c1b", overflow: "hidden" }}
    >
      <div className="dot-bg" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "900px", height: "500px",
        background: "radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.04), transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <div className="reveal" style={{ marginBottom: "20px" }}>
            <span className="section-label">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1L6.25 4.25H9.5L6.75 6.25l1.25 3.25L5 7.5 1.75 9.5 3 6.25.25 4.25h3.25L5 1z"
                  stroke="#00d4ff" strokeWidth="0.8" fill="none" />
              </svg>
              Why Corgent
            </span>
          </div>
          <h2 className="reveal delay-1" style={{
            fontSize: "clamp(2.2rem, 4.8vw, 4.2rem)",
            fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: "20px",
          }}>
            <span style={{ color: "#ffffff" }}>THE GLOBAL STANDARD</span>
            <br />
            <span className="gradient-text">FOR ADVANCED ELECTRONICS</span>
          </h2>
          <p className="reveal delay-2" style={{
            color: "#94a3b8", maxWidth: "540px", margin: "0 auto", lineHeight: 1.8, fontSize: "1rem",
          }}>
            Decades of manufacturing excellence, powered by proprietary AI — delivering quality,
            precision, and speed that traditional PCBA manufacturers cannot match.
          </p>
        </div>

        {/* Animated Stats */}
        <div
          ref={statsRef}
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px",
            marginBottom: "80px",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "16px",
            overflow: "hidden",
            background: "rgba(255,255,255,0.025)",
          }}
        >
          {[
            { count: c1, suffix: "M+", label: "PCBs Assembled",      sub: "Since founding",    color: "#00d4ff" },
            { count: c2, suffix: "%",  label: "First-Pass Yield",     sub: "Industry avg: 96%", color: "#8b5cf6", divide: 10 },
            { count: c3, suffix: "×",  label: "Faster Design",        sub: "vs. traditional",   color: "#00e5aa" },
            { count: c4, suffix: "hr", label: "Prototype Turnaround", sub: "Guaranteed",         color: "#f59e0b" },
          ].map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: "48px 28px",
                textAlign: "center",
                borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
                background: "#071424",
                position: "relative", overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", inset: 0,
                background: `radial-gradient(circle at 50% 0%, ${s.color}06, transparent 70%)`,
              }} />
              <div style={{
                fontSize: "clamp(2.4rem, 3.8vw, 3.8rem)",
                fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1,
                color: s.color, marginBottom: "10px", position: "relative",
              }}>
                {s.divide ? (s.count / s.divide).toFixed(1) : s.count}{s.suffix}
              </div>
              <div style={{ fontWeight: 700, color: "#e2e8f0", fontSize: "0.875rem", marginBottom: "4px", position: "relative" }}>
                {s.label}
              </div>
              <div style={{ fontSize: "0.72rem", color: "#4a6080", position: "relative" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`reveal card-premium delay-${i + 1}`}
              style={{ padding: "36px 32px" }}
            >
              <div style={{
                width: "56px", height: "56px", borderRadius: "14px",
                background: `${p.color}0d`,
                border: `1px solid ${p.color}1e`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "22px",
              }}>
                {p.icon}
              </div>
              <h3 style={{
                fontSize: "1.05rem", fontWeight: 800,
                color: "#ffffff", marginBottom: "12px",
              }}>
                {p.title}
              </h3>
              <p style={{ fontSize: "0.875rem", color: "#94a3b8", lineHeight: 1.75 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
