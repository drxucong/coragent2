"use client";

import { useEffect } from "react";

const stats = [
  { val: "50M+",  lab: "PCBs Assembled",       color: "#00d4ff" },
  { val: "99.8%", lab: "First-Pass Yield",      color: "#8b5cf6" },
  { val: "10×",   lab: "Faster AI Design",      color: "#00e5aa" },
  { val: "24hr",  lab: "Prototype Turnaround",  color: "#f59e0b" },
];

export default function HeroSection() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.05 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#020c1b",
      }}
    >
      {/* ── Layered backgrounds ── */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />

      {/* Right luminance */}
      <div style={{
        position: "absolute", top: "0%", right: "-5%",
        width: "800px", height: "800px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,255,0.065) 0%, transparent 60%)",
        filter: "blur(80px)", pointerEvents: "none",
      }} />
      {/* Left lower luminance */}
      <div style={{
        position: "absolute", bottom: "10%", left: "0%",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(33,113,232,0.05) 0%, transparent 65%)",
        filter: "blur(100px)", pointerEvents: "none",
      }} />

      <div className="scan-line" />

      {/* ── Hero content — fills remaining space ── */}
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <div
          style={{
            position: "relative", zIndex: 10,
            maxWidth: "1280px", margin: "0 auto",
            padding: "120px 40px 40px",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left */}
          <div>
            <div className="reveal" style={{ marginBottom: "28px" }}>
              <span className="section-label">
                <span style={{
                  width: "7px", height: "7px", borderRadius: "50%",
                  background: "#00d4ff", boxShadow: "0 0 8px #00d4ff",
                  display: "inline-block", flexShrink: 0,
                  animation: "glow-pulse 2s ease-in-out infinite",
                }} />
                Advanced PCBA Manufacturing &amp; AI Engineering
              </span>
            </div>

            <h1
              className="reveal delay-1"
              style={{
                fontSize: "clamp(3rem, 6vw, 6rem)",
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: "-0.045em",
                marginBottom: "32px",
              }}
            >
              <span style={{ color: "#ffffff" }}>PRECISION</span>
              <br />
              <span className="gradient-text">PCBA</span>
              <br />
              <span style={{ color: "#ffffff" }}>AT GLOBAL</span>
              <br />
              <span style={{ color: "#ffffff" }}>SCALE.</span>
            </h1>

            <p
              className="reveal delay-2"
              style={{
                fontSize: "1.05rem",
                color: "#94a3b8",
                maxWidth: "460px",
                lineHeight: 1.82,
                marginBottom: "40px",
              }}
            >
              IPC Class III certified manufacturing and AI-augmented design engineering.
              From first prototype to mass production — uncompromising quality
              at every volume.
            </p>

            <div className="reveal delay-3" style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <a href="#services" className="btn-primary" style={{ fontSize: "0.9rem" }}>
                View Capabilities
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7h9M8.5 3.5l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#ai-agent" className="btn-secondary" style={{ fontSize: "0.9rem" }}>
                AI Design Platform
              </a>
            </div>

            {/* Certs */}
            <div className="reveal delay-4" style={{
              marginTop: "44px", display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center",
            }}>
              <span style={{ fontSize: "0.65rem", color: "#2e4a6b", letterSpacing: "0.1em", textTransform: "uppercase", marginRight: "4px" }}>Certified</span>
              {["IPC Class III", "ISO 9001", "AS9100D", "IATF 16949", "RoHS"].map((c) => (
                <span key={c} style={{
                  fontSize: "0.66rem", fontWeight: 600, color: "#4a6080",
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "4px", padding: "3px 9px", letterSpacing: "0.04em",
                }}>{c}</span>
              ))}
            </div>
          </div>

          {/* Right: PCB Visual */}
          <div className="hero-visual reveal-right" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <PCBHeroArt />
          </div>
        </div>
      </div>

      {/* ── Bottom Metrics Strip ── */}
      <div
        style={{
          position: "relative", zIndex: 20,
          background: "rgba(3,10,22,0.9)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderTop: "1px solid rgba(0,212,255,0.12)",
        }}
      >
        <div style={{
          maxWidth: "1280px", margin: "0 auto", padding: "0 40px",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        }}>
          {stats.map((s, i) => (
            <div
              key={s.val}
              className="reveal"
              style={{
                padding: "36px 0",
                paddingLeft: i > 0 ? "40px" : "0",
                borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
              }}
            >
              <div style={{
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 900, color: s.color,
                letterSpacing: "-0.03em", lineHeight: 1,
                marginBottom: "8px",
              }}>
                {s.val}
              </div>
              <div style={{
                fontSize: "0.72rem", color: "#4a6080",
                textTransform: "uppercase", letterSpacing: "0.08em",
              }}>
                {s.lab}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PCB Hero Art ── */
function PCBHeroArt() {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: "560px", aspectRatio: "1" }}>
      <div style={{
        position: "absolute", inset: "-8%", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)",
        filter: "blur(30px)", animation: "glow-pulse 5s ease-in-out infinite",
      }} />
      <svg viewBox="0 0 520 520" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "100%", filter: "drop-shadow(0 0 24px rgba(0,212,255,0.12))" }}>
        {/* PCB Board */}
        <rect x="30" y="30" width="460" height="460" rx="14" fill="#020e1b" stroke="rgba(0,212,255,0.14)" strokeWidth="1" />
        {/* Corner holes */}
        {[[58,58],[462,58],[58,462],[462,462]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="7" fill="none" stroke="rgba(0,212,255,0.3)" strokeWidth="1.2" />
        ))}
        {/* Main IC */}
        <rect x="170" y="170" width="180" height="180" rx="8"
          fill="#040d1a" stroke="#00d4ff" strokeWidth="1.8" opacity="0.95" />
        {/* IC inner grid */}
        {[0,1,2,3,4,5].map(i => (
          <line key={`h${i}`} x1="174" y1={186+i*28} x2="346" y2={186+i*28}
            stroke="rgba(0,212,255,0.06)" strokeWidth="0.5" />
        ))}
        {[0,1,2,3,4,5].map(i => (
          <line key={`v${i}`} x1={186+i*28} y1="174" x2={186+i*28} y2="346"
            stroke="rgba(0,212,255,0.06)" strokeWidth="0.5" />
        ))}
        <text x="260" y="252" textAnchor="middle" fill="#00d4ff" fontSize="11"
          fontFamily="monospace" fontWeight="bold" opacity="0.9">CORGENT</text>
        <text x="260" y="268" textAnchor="middle" fill="#00d4ff" fontSize="7.5"
          fontFamily="monospace" opacity="0.5">AI-7900X · Rev 4</text>
        <circle cx="260" cy="286" r="4" fill="#00d4ff" opacity="0.7">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* IC pins all sides */}
        {[180,196,212,228,244,260,276,292,308,324,336].map((x, i) => (
          <rect key={`pt${i}`} x={x} y="158" width="7" height="12" rx="1.5"
            fill="#040d1a" stroke="rgba(0,212,255,0.4)" strokeWidth="0.8" />
        ))}
        {[180,196,212,228,244,260,276,292,308,324,336].map((x, i) => (
          <rect key={`pb${i}`} x={x} y="350" width="7" height="12" rx="1.5"
            fill="#040d1a" stroke="rgba(0,212,255,0.4)" strokeWidth="0.8" />
        ))}
        {[180,196,212,228,244,260,276,292,308,324,336].map((y, i) => (
          <rect key={`pl${i}`} x="158" y={y} width="12" height="7" rx="1.5"
            fill="#040d1a" stroke="rgba(0,212,255,0.4)" strokeWidth="0.8" />
        ))}
        {[180,196,212,228,244,260,276,292,308,324,336].map((y, i) => (
          <rect key={`pr${i}`} x="350" y={y} width="12" height="7" rx="1.5"
            fill="#040d1a" stroke="rgba(0,212,255,0.4)" strokeWidth="0.8" />
        ))}

        {/* Animated traces */}
        <g stroke="#00d4ff" strokeWidth="1.3" fill="none">
          <path d="M170 260 L100 260 L100 130 L70 130">
            <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="3s" repeatCount="indefinite" />
          </path>
          <path d="M350 260 L420 260 L420 130 L450 130">
            <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="3.8s" repeatCount="indefinite" />
          </path>
          <path d="M260 170 L260 100 L370 100 L370 60">
            <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="2.7s" repeatCount="indefinite" />
          </path>
          <path d="M260 350 L260 420 L140 420 L140 460">
            <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="4.2s" repeatCount="indefinite" />
          </path>
          <path d="M210 350 L210 430 L340 430 L340 460">
            <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="2.9s" repeatCount="indefinite" />
          </path>
          <path d="M310 170 L310 80 L190 80 L190 60">
            <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="3.5s" repeatCount="indefinite" />
          </path>
          <path d="M170 210 L80 210 L80 350 L60 350">
            <animate attributeName="stroke-opacity" values="0.15;0.7;0.15" dur="4.5s" repeatCount="indefinite" />
          </path>
          <path d="M350 310 L440 310 L440 400 L460 400">
            <animate attributeName="stroke-opacity" values="0.15;0.7;0.15" dur="3.3s" repeatCount="indefinite" />
          </path>
        </g>

        {/* Secondary chips */}
        <rect x="60" y="62" width="80" height="56" rx="4"
          fill="#040d1a" stroke="rgba(0,212,255,0.3)" strokeWidth="1" />
        <text x="100" y="91" textAnchor="middle" fill="#00d4ff" fontSize="7" fontFamily="monospace" opacity="0.75">DDR5</text>
        <text x="100" y="103" textAnchor="middle" fill="#94a3b8" fontSize="5.5" fontFamily="monospace" opacity="0.45">32GB ECC</text>

        <rect x="380" y="62" width="80" height="56" rx="4"
          fill="#040d1a" stroke="rgba(139,92,246,0.3)" strokeWidth="1" />
        <text x="420" y="91" textAnchor="middle" fill="#8b5cf6" fontSize="7" fontFamily="monospace" opacity="0.75">NVMe</text>
        <text x="420" y="103" textAnchor="middle" fill="#94a3b8" fontSize="5.5" fontFamily="monospace" opacity="0.45">PCIe 5.0</text>

        <rect x="60" y="380" width="80" height="56" rx="4"
          fill="#040d1a" stroke="rgba(0,229,170,0.25)" strokeWidth="1" />
        <text x="100" y="409" textAnchor="middle" fill="#00e5aa" fontSize="7" fontFamily="monospace" opacity="0.7">FPGA</text>
        <text x="100" y="421" textAnchor="middle" fill="#94a3b8" fontSize="5.5" fontFamily="monospace" opacity="0.4">XC7A200T</text>

        <rect x="380" y="380" width="80" height="56" rx="4"
          fill="#040d1a" stroke="rgba(245,158,11,0.25)" strokeWidth="1" />
        <text x="420" y="409" textAnchor="middle" fill="#f59e0b" fontSize="7" fontFamily="monospace" opacity="0.7">PMU</text>
        <text x="420" y="421" textAnchor="middle" fill="#94a3b8" fontSize="5.5" fontFamily="monospace" opacity="0.4">Multi-rail</text>

        {/* Passive components grid */}
        {[
          [96,155],[118,155],[140,155],[96,175],[118,175],
          [96,345],[118,345],[140,345],[96,365],[118,365],
          [375,155],[395,155],[415,155],[375,175],[395,175],
          [375,345],[395,345],[415,345],[375,365],[395,365],
        ].map(([x,y],i) => (
          <rect key={i} x={x} y={y} width="11" height="6" rx="1.5"
            fill="#040d1a" stroke="rgba(0,212,255,0.3)" strokeWidth="0.7" />
        ))}

        {/* Via array */}
        {[
          [120,120],[260,120],[400,120],
          [120,260],[400,260],
          [120,400],[260,400],[400,400],
          [150,150],[370,150],[150,370],[370,370],
        ].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5"
            fill="#040d1a" stroke="rgba(0,212,255,0.28)" strokeWidth="1.1">
            <animate attributeName="stroke-opacity" values="0.15;0.6;0.15"
              dur={`${2.2 + i * 0.28}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    </div>
  );
}
