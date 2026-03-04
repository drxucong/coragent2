"use client";

import { useEffect } from "react";

const services = [
  {
    num: "01", tag: "Manufacturing", accent: "#00d4ff",
    title: "Precision PCBA\nManufacturing",
    desc: "Full-spectrum PCB assembly under IPC Class III standards with AI-assisted process control. From bare board to finished product — SMT, THT, BGA, and mixed-technology lines operating at maximum precision.",
    bullets: [
      "SMT & Through-Hole Assembly",
      "BGA / QFN / Fine-Pitch (01005)",
      "AOI + 3D X-Ray Inspection",
      "24hr Prototype · Mass Production",
    ],
  },
  {
    num: "02", tag: "Design", accent: "#8b5cf6",
    title: "Electronic Design\nServices",
    desc: "End-to-end hardware engineering from system architecture through schematic capture, multi-layer PCB layout, signal integrity analysis, and DFM verification — delivered by senior engineers.",
    bullets: [
      "Schematic Capture & Review",
      "1–32 Layer PCB Layout",
      "Signal & Power Integrity",
      "DFM / DFA Analysis",
    ],
  },
  {
    num: "03", tag: "AI Platform", accent: "#00e5aa",
    title: "Corgent AI\nDesign Platform",
    desc: "Proprietary AI platform trained on millions of real electronics designs. Autonomous schematic generation, component selection, layout optimization, and DRC — delivering engineering-ready outputs 10× faster.",
    bullets: [
      "Autonomous Schematic Generation",
      "Intelligent BOM Optimization",
      "AI-Driven Layout & Routing",
      "Real-time DRC / ERC Validation",
    ],
  },
  {
    num: "04", tag: "Quality", accent: "#f59e0b",
    title: "Quality Assurance\n& Testing",
    desc: "Multi-stage verification pipeline covering AOI, 3D X-ray inspection, in-circuit testing, and functional validation. AI vision detects micro-defects invisible to traditional inspection — every board, every time.",
    bullets: [
      "Automated Optical Inspection",
      "3D X-Ray (AXI) Inspection",
      "In-Circuit Testing (ICT)",
      "Functional & Environmental Test",
    ],
  },
];

export default function ServicesSection() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.06 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" style={{ position: "relative", background: "#020c1b", overflow: "hidden" }}>
      {/* ── Section header ── */}
      <div style={{
        position: "relative", maxWidth: "1280px", margin: "0 auto",
        padding: "100px 40px 72px",
      }}>
        <div className="reveal" style={{ marginBottom: "18px" }}>
          <span className="section-label">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <circle cx="5" cy="5" r="4" stroke="#00d4ff" strokeWidth="1.2" />
              <circle cx="5" cy="5" r="1.5" fill="#00d4ff" />
            </svg>
            Core Services
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "40px", flexWrap: "wrap" }}>
          <h2 className="reveal delay-1" style={{
            fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
            fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.0,
            flex: "0 0 auto",
          }}>
            <span style={{ color: "#ffffff" }}>End-to-End</span>
            <br />
            <span className="gradient-text">Manufacturing Solutions</span>
          </h2>
          <p className="reveal delay-2" style={{
            color: "#94a3b8", fontSize: "0.975rem", lineHeight: 1.8,
            maxWidth: "400px", paddingBottom: "6px", flex: "1 1 280px",
          }}>
            Four integrated disciplines — one seamless pipeline from design through
            verified production.
          </p>
        </div>
      </div>

      {/* ── Alternating full-width rows ── */}
      {services.map((s, i) => (
        <div
          key={s.num}
          className="service-row"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            minHeight: "520px",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            background: i % 2 === 0 ? "#020c1b" : "#030f1f",
            position: "relative",
          }}
        >
          {/* Subtle accent glow per row */}
          <div style={{
            position: "absolute", inset: 0,
            background: `radial-gradient(ellipse 50% 100% at ${i % 2 === 0 ? "80%" : "20%"} 50%, ${s.accent}04, transparent)`,
            pointerEvents: "none",
          }} />

          {/* Text side */}
          <div
            className={i % 2 === 0 ? "reveal-left" : "reveal-right"}
            style={{
              order: i % 2 === 0 ? 1 : 2,
              padding: "72px 64px",
              display: "flex", flexDirection: "column", justifyContent: "center",
              position: "relative", zIndex: 1,
            }}
          >
            {/* Number + tag */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
              <span style={{
                fontSize: "0.65rem", fontWeight: 900, color: `${s.accent}80`,
                fontFamily: "var(--font-geist-mono)", letterSpacing: "0.16em",
              }}>
                {s.num}
              </span>
              <span style={{
                fontSize: "0.62rem", fontWeight: 700, color: s.accent,
                background: `${s.accent}10`, border: `1px solid ${s.accent}25`,
                borderRadius: "4px", padding: "3px 10px",
                textTransform: "uppercase", letterSpacing: "0.09em",
              }}>
                {s.tag}
              </span>
            </div>

            {/* Title */}
            <h3 style={{
              fontSize: "clamp(1.7rem, 2.8vw, 2.5rem)", fontWeight: 900,
              color: "#ffffff", lineHeight: 1.1, letterSpacing: "-0.025em",
              whiteSpace: "pre-line", marginBottom: "20px",
            }}>
              {s.title}
            </h3>

            {/* Desc */}
            <p style={{
              color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.82,
              maxWidth: "440px", marginBottom: "32px",
            }}>
              {s.desc}
            </p>

            {/* Bullets */}
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px" }}>
              {s.bullets.map((b) => (
                <li key={b} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "0.875rem", color: "#e2e8f0", fontWeight: 500 }}>
                  <span style={{
                    width: "18px", height: "18px", borderRadius: "50%", flexShrink: 0,
                    background: `${s.accent}18`, border: `1px solid ${s.accent}35`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1.5 4l1.8 1.8 3.2-3.2" stroke={s.accent} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            {/* CTA link */}
            <a
              href={`#${s.tag.toLowerCase().replace(/\s+/, "-")}`}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                color: s.accent, fontSize: "0.875rem", fontWeight: 700,
                textDecoration: "none", letterSpacing: "0.02em",
                transition: "gap 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.gap = "12px"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.gap = "8px"; }}
            >
              Learn More
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8.5 3.5l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Visual side */}
          <div
            className={i % 2 === 0 ? "reveal-right" : "reveal-left"}
            style={{
              order: i % 2 === 0 ? 2 : 1,
              position: "relative",
              background: `linear-gradient(${i % 2 === 0 ? "135deg" : "225deg"}, ${s.accent}08 0%, rgba(2,12,27,0.4) 60%)`,
              borderLeft: i % 2 === 0 ? `1px solid rgba(255,255,255,0.05)` : "none",
              borderRight: i % 2 !== 0 ? `1px solid rgba(255,255,255,0.05)` : "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              overflow: "hidden",
              padding: "40px",
            }}
          >
            {/* Corner accent */}
            <div style={{
              position: "absolute",
              top: i % 2 === 0 ? "0" : "auto",
              bottom: i % 2 !== 0 ? "0" : "auto",
              left: i % 2 !== 0 ? "0" : "auto",
              right: i % 2 === 0 ? "0" : "auto",
              width: "200px", height: "200px",
              background: `radial-gradient(circle, ${s.accent}0c 0%, transparent 70%)`,
              pointerEvents: "none",
            }} />
            {getServiceArt(s.num, s.accent)}
          </div>
        </div>
      ))}

      {/* ── Bottom divider ── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />
    </section>
  );
}

/* ── Large Service Art ─── */
function getServiceArt(num: string, accent: string) {
  switch (num) {
    case "01": return <ManufacturingArtLarge accent={accent} />;
    case "02": return <DesignArtLarge accent={accent} />;
    case "03": return <AIArtLarge accent={accent} />;
    case "04": return <QualityArtLarge accent={accent} />;
    default: return null;
  }
}

function ManufacturingArtLarge({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 480 400" fill="none" style={{ width: "100%", maxWidth: "480px", filter: `drop-shadow(0 0 30px ${accent}18)` }}>
      {/* Board */}
      <rect x="20" y="20" width="440" height="360" rx="10" fill="#020e1b" stroke={`${accent}22`} strokeWidth="1" />
      {/* Grid */}
      {[60,100,140,180,220,260,300,340,380,420].map(x => (
        <line key={x} x1={x} y1="20" x2={x} y2="380" stroke={`${accent}05`} strokeWidth="0.6" />
      ))}
      {[60,100,140,180,220,260,300,340].map(y => (
        <line key={y} x1="20" y1={y} x2="460" y2={y} stroke={`${accent}05`} strokeWidth="0.6" />
      ))}
      {/* Main large IC */}
      <rect x="160" y="120" width="160" height="160" rx="6" fill="#040d1a" stroke={accent} strokeWidth="1.8" opacity="0.9" />
      <text x="240" y="196" textAnchor="middle" fill={accent} fontSize="11" fontFamily="monospace" fontWeight="bold" opacity="0.9">CORGENT</text>
      <text x="240" y="212" textAnchor="middle" fill={accent} fontSize="7.5" fontFamily="monospace" opacity="0.5">MCU · 256KB</text>
      <circle cx="240" cy="228" r="4" fill={accent} opacity="0.7">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
      </circle>
      {/* IC pins */}
      {[168,184,200,216,232,248,264,280,296,308].map((x,i) => (
        <rect key={`t${i}`} x={x} y="110" width="7" height="10" rx="1.5" fill="#040d1a" stroke={`${accent}50`} strokeWidth="0.8" />
      ))}
      {[168,184,200,216,232,248,264,280,296,308].map((x,i) => (
        <rect key={`b${i}`} x={x} y="280" width="7" height="10" rx="1.5" fill="#040d1a" stroke={`${accent}50`} strokeWidth="0.8" />
      ))}
      {[128,144,160,176,192,208,224,240,256,268].map((y,i) => (
        <rect key={`l${i}`} x="150" y={y} width="10" height="7" rx="1.5" fill="#040d1a" stroke={`${accent}50`} strokeWidth="0.8" />
      ))}
      {[128,144,160,176,192,208,224,240,256,268].map((y,i) => (
        <rect key={`r${i}`} x="320" y={y} width="10" height="7" rx="1.5" fill="#040d1a" stroke={`${accent}50`} strokeWidth="0.8" />
      ))}
      {/* Traces */}
      <path d="M160 200 L100 200 L100 80 L60 80" stroke={accent} strokeWidth="1.2" opacity="0.5">
        <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="2.5s" repeatCount="indefinite" />
      </path>
      <path d="M320 200 L390 200 L390 80 L430 80" stroke={accent} strokeWidth="1.2" opacity="0.5">
        <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="3.2s" repeatCount="indefinite" />
      </path>
      <path d="M240 120 L240 60 L360 60" stroke={accent} strokeWidth="1.2" opacity="0.4">
        <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M240 280 L240 340 L120 340 L120 370" stroke={accent} strokeWidth="1.2" opacity="0.4">
        <animate attributeName="stroke-opacity" values="0.2;0.8;0.2" dur="3.8s" repeatCount="indefinite" />
      </path>
      <path d="M200 280 L200 360 L360 360 L360 370" stroke={accent} strokeWidth="1" opacity="0.3">
        <animate attributeName="stroke-opacity" values="0.1;0.6;0.1" dur="4s" repeatCount="indefinite" />
      </path>
      {/* Secondary chips */}
      <rect x="40" y="50" width="72" height="50" rx="4" fill="#040d1a" stroke={`${accent}35`} strokeWidth="1" />
      <text x="76" y="77" textAnchor="middle" fill={accent} fontSize="7" fontFamily="monospace" opacity="0.7">DDR5</text>
      <rect x="360" y="50" width="72" height="50" rx="4" fill="#040d1a" stroke={`${accent}25`} strokeWidth="1" />
      <text x="396" y="77" textAnchor="middle" fill={accent} fontSize="7" fontFamily="monospace" opacity="0.7">FLASH</text>
      <rect x="40" y="300" width="60" height="40" rx="3" fill="#040d1a" stroke={`${accent}25`} strokeWidth="1" />
      <text x="70" y="322" textAnchor="middle" fill={accent} fontSize="6.5" fontFamily="monospace" opacity="0.6">PWR</text>
      {/* Passives */}
      {[[90,120],[110,120],[90,140],[110,140],[360,280],[380,280],[360,300],[380,300]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="12" height="7" rx="1.5" fill="#040d1a" stroke={`${accent}38`} strokeWidth="0.8" />
      ))}
      {/* Vias */}
      {[[120,100],[200,60],[320,60],[400,100],[420,200],[420,300],[320,360],[200,360],[100,300],[100,200]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="4.5" fill="#040d1a" stroke={`${accent}32`} strokeWidth="1">
          <animate attributeName="stroke-opacity" values="0.15;0.6;0.15" dur={`${2+i*0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* AOI scan beam */}
      <line x1="20" y1="0" x2="460" y2="0" stroke={`${accent}40`} strokeWidth="1.5">
        <animateTransform attributeName="transform" type="translate" values="0,20; 0,380; 0,20" dur="5s" repeatCount="indefinite" />
      </line>
    </svg>
  );
}

function DesignArtLarge({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 480 400" fill="none" style={{ width: "100%", maxWidth: "480px", filter: `drop-shadow(0 0 30px ${accent}15)` }}>
      <rect x="20" y="20" width="440" height="360" rx="8" fill="#060414" stroke={`${accent}18`} strokeWidth="1" />
      {/* EDA grid */}
      {[44,64,84,104,124,144,164,184,204,224,244,264,284,304,324,344,364,384,404,424,444].map(x => (
        <line key={x} x1={x} y1="20" x2={x} y2="380" stroke={`${accent}06`} strokeWidth="0.5" />
      ))}
      {[44,64,84,104,124,144,164,184,204,224,244,264,284,304,324,344,364].map(y => (
        <line key={y} x1="20" y1={y} x2="460" y2={y} stroke={`${accent}06`} strokeWidth="0.5" />
      ))}
      {/* Schematic elements */}
      {/* Left to right main wire */}
      <path d="M50 200 L120 200" stroke={accent} strokeWidth="1.8" opacity="0.8" />
      <path d="M180 200 L260 200" stroke={accent} strokeWidth="1.8" opacity="0.8" />
      <path d="M320 200 L400 200" stroke={accent} strokeWidth="1.8" opacity="0.8" />
      <path d="M400 200 L430 200" stroke={accent} strokeWidth="1.8" opacity="0.6" />
      {/* Resistors */}
      <rect x="120" y="188" width="60" height="24" rx="3" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.9" />
      <text x="150" y="204" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace" opacity="0.7">R1</text>
      <rect x="260" y="188" width="60" height="24" rx="3" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.9" />
      <text x="290" y="204" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace" opacity="0.7">R2</text>
      {/* Capacitors vertical */}
      <line x1="150" y1="140" x2="150" y2="188" stroke={accent} strokeWidth="1.5" opacity="0.7" />
      <line x1="130" y1="140" x2="170" y2="140" stroke={accent} strokeWidth="2.5" opacity="0.9" />
      <line x1="130" y1="130" x2="170" y2="130" stroke={accent} strokeWidth="2.5" opacity="0.9" />
      <line x1="150" y1="115" x2="150" y2="130" stroke={accent} strokeWidth="1.5" opacity="0.7" />
      <line x1="150" y1="100" x2="150" y2="115" stroke={accent} strokeWidth="1.2" opacity="0.5" strokeDasharray="4 3" />
      <text x="175" y="136" fill={accent} fontSize="8" fontFamily="monospace" opacity="0.6">C1</text>
      {/* Op-amp triangle */}
      <polygon points="340,160 340,240 400,200" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.8" />
      <text x="365" y="204" textAnchor="middle" fill={accent} fontSize="8" fontFamily="monospace" opacity="0.6">AMP</text>
      <line x1="320" y1="175" x2="340" y2="175" stroke={accent} strokeWidth="1.2" opacity="0.7" />
      <line x1="320" y1="225" x2="340" y2="225" stroke={accent} strokeWidth="1.2" opacity="0.7" />
      <line x1="400" y1="200" x2="420" y2="200" stroke={accent} strokeWidth="1.5" opacity="0.7" />
      {/* Ground symbols */}
      {[[150,92],[290,155]].map(([x,y],i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x} y2={y+16} stroke={accent} strokeWidth="1.2" opacity="0.5" />
          <line x1={x-12} y1={y+16} x2={x+12} y2={y+16} stroke={accent} strokeWidth="1.5" opacity="0.5" />
          <line x1={x-8} y1={y+22} x2={x+8} y2={y+22} stroke={accent} strokeWidth="1.2" opacity="0.4" />
          <line x1={x-4} y1={y+28} x2={x+4} y2={y+28} stroke={accent} strokeWidth="1" opacity="0.3" />
        </g>
      ))}
      {/* Node dots */}
      {[[150,200],[180,200],[260,200],[320,200]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill={accent} opacity="0.85" />
      ))}
      {/* Branch lines */}
      <line x1="150" y1="188" x2="150" y2="200" stroke={accent} strokeWidth="1.5" opacity="0.7" />
      <line x1="290" y1="188" x2="290" y2="260" stroke={accent} strokeWidth="1.2" opacity="0.6" />
      <line x1="270" y1="260" x2="310" y2="260" stroke={accent} strokeWidth="2.5" opacity="0.7" />
      <line x1="270" y1="270" x2="310" y2="270" stroke={accent} strokeWidth="2.5" opacity="0.7" />
      <line x1="290" y1="270" x2="290" y2="310" stroke={accent} strokeWidth="1.2" opacity="0.5" strokeDasharray="3 3" />
      <text x="318" y="266" fill={accent} fontSize="8" fontFamily="monospace" opacity="0.6">C2</text>
      {/* VCC indicators */}
      <line x1="50" y1="200" x2="50" y2="100" stroke={accent} strokeWidth="1.2" opacity="0.5" strokeDasharray="4 3" />
      <polygon points="40,100 60,100 50,84" fill={accent} opacity="0.5" />
      <text x="62" y="96" fill={accent} fontSize="8" fontFamily="monospace" opacity="0.7">VCC</text>
      {/* Connector pins */}
      {[170,186,202,218,234].map((y,i) => (
        <g key={i}>
          <rect x="430" y={y} width="22" height="10" rx="1" fill="#040d1a" stroke={`${accent}55`} strokeWidth="0.8" />
          <line x1="420" y1={y+5} x2="430" y2={y+5} stroke={accent} strokeWidth="1" opacity="0.6" />
          <text x="452" y={y+8} fill={accent} fontSize="6" fontFamily="monospace" opacity="0.5">P{i+1}</text>
        </g>
      ))}
    </svg>
  );
}

function AIArtLarge({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 480 400" fill="none" style={{ width: "100%", maxWidth: "480px", filter: `drop-shadow(0 0 30px ${accent}14)` }}>
      <rect x="20" y="20" width="440" height="360" rx="8" fill="#030e12" stroke={`${accent}18`} strokeWidth="1" />
      {/* Header */}
      <rect x="20" y="20" width="440" height="42" rx="8" fill={`${accent}0a`} />
      <circle cx="44" cy="41" r="5" fill={accent} opacity="0.7">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="56" y="46" fill={accent} fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.85" letterSpacing="1">CORGENT AI PROCESSING ENGINE</text>

      {/* 3-phase layout */}
      {/* Phase 1: Input */}
      <rect x="36" y="76" width="118" height="280" rx="6" fill="rgba(255,255,255,0.02)" stroke={`${accent}20`} strokeWidth="1" />
      <text x="95" y="97" textAnchor="middle" fill={accent} fontSize="7.5" fontFamily="monospace" fontWeight="bold" opacity="0.7" letterSpacing="1">INPUT</text>
      {["Design Specs","Reference Sch.","Constraints","Cost Targets","Volume Goals"].map((item, i) => (
        <g key={item}>
          <rect x="44" y={108+i*44} width="102" height="34" rx="4" fill={`${accent}08`} stroke={`${accent}18`} strokeWidth="0.8" />
          <circle cx="56" cy={125+i*44} r="3" fill={accent} opacity="0.6} " />
          <text x="64" y={121+i*44} fill="#94a3b8" fontSize="7" fontFamily="monospace" opacity="0.85">{item}</text>
        </g>
      ))}

      {/* Arrows phase1→2 */}
      <path d="M154 200 L182 200" stroke={accent} strokeWidth="1.5" opacity="0.5">
        <animate attributeName="stroke-opacity" values="0.2;0.9;0.2" dur="1.5s" repeatCount="indefinite" />
      </path>
      <path d="M178 196 L184 200 L178 204" stroke={accent} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

      {/* Phase 2: AI Engine (wider, highlighted) */}
      <rect x="182" y="70" width="136" height="292" rx="6" fill={`${accent}06`} stroke={accent} strokeWidth="1.2" />
      <text x="250" y="93" textAnchor="middle" fill={accent} fontSize="8" fontFamily="monospace" fontWeight="bold" opacity="0.95" letterSpacing="1">AI ENGINE</text>
      {["Schematic Gen.","Component Sel.","PCB Layout","DFM Check","SI Analysis","BOM Optimize"].map((item, i) => (
        <g key={item}>
          <rect x="190" y={102+i*42} width="120" height="32" rx="4" fill={`${accent}0c`} stroke={`${accent}25`} strokeWidth="0.8" />
          <circle cx="203" cy={118+i*42} r="3.5" fill={accent} opacity="0.7">
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${1.2+i*0.3}s`} repeatCount="indefinite" />
          </circle>
          <text x="212" y={115+i*42} fill="#e2e8f0" fontSize="7.5" fontFamily="monospace" opacity="0.9">{item}</text>
        </g>
      ))}

      {/* Arrows phase2→3 */}
      <path d="M318 200 L346 200" stroke={accent} strokeWidth="1.5" opacity="0.5">
        <animate attributeName="stroke-opacity" values="0.2;0.9;0.2" dur="1.5s" repeatCount="indefinite" begin="0.75s" />
      </path>
      <path d="M342 196 L348 200 L342 204" stroke={accent} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

      {/* Phase 3: Output */}
      <rect x="346" y="76" width="118" height="280" rx="6" fill="rgba(255,255,255,0.02)" stroke={`${accent}20`} strokeWidth="1" />
      <text x="405" y="97" textAnchor="middle" fill={accent} fontSize="7.5" fontFamily="monospace" fontWeight="bold" opacity="0.7" letterSpacing="1">OUTPUT</text>
      {["Gerber Files","Bill of Matls","Assembly Drw.","Test Spec","Quality Rpt"].map((item, i) => (
        <g key={item}>
          <rect x="354" y={108+i*44} width="102" height="34" rx="4" fill={`${accent}08`} stroke={`${accent}18`} strokeWidth="0.8" />
          <svg x="356" y={116+i*44} width="10" height="10" viewBox="0 0 10 10">
            <path d="M2 5l2.5 2.5L8 2.5" stroke={accent} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8" />
          </svg>
          <text x="372" y={121+i*44} fill="#94a3b8" fontSize="7" fontFamily="monospace" opacity="0.85">{item}</text>
        </g>
      ))}

      {/* Bottom timing bar */}
      <rect x="36" y="364" width="408" height="1" fill={`${accent}20`} />
    </svg>
  );
}

function QualityArtLarge({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 480 400" fill="none" style={{ width: "100%", maxWidth: "480px", filter: `drop-shadow(0 0 30px ${accent}15)` }}>
      <rect x="20" y="20" width="440" height="360" rx="8" fill="#120800" stroke={`${accent}18`} strokeWidth="1" />
      {/* Header bar */}
      <rect x="20" y="20" width="440" height="40" rx="8" fill={`${accent}0a`} />
      <circle cx="42" cy="40" r="5" fill={accent} opacity="0.7">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="55" y="45" fill={accent} fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.85" letterSpacing="1">AOI INSPECTION SYSTEM</text>
      {/* Scan status */}
      <text x="420" y="45" textAnchor="end" fill="#00e5aa" fontSize="8" fontFamily="monospace" opacity="0.8">● PASS</text>

      {/* PCB under inspection */}
      <rect x="60" y="78" width="240" height="180" rx="6" fill="#030c18" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
      {/* PCB grid */}
      {[80,100,120,140,160,180,200,220,240,260,280].map(x => (
        <line key={x} x1={x} y1="78" x2={x} y2="258" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
      ))}
      {/* Components on PCB */}
      <rect x="110" y="100" width="70" height="60" rx="3" fill="#040d1a" stroke={`${accent}55`} strokeWidth="1" />
      <text x="145" y="132" textAnchor="middle" fill={accent} fontSize="8" fontFamily="monospace" opacity="0.8">MCU</text>
      {[[80,100],[80,120],[80,140],[80,160],[80,180],[80,200],[80,220]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="16" height="8" rx="1.5" fill="#040d1a" stroke={`${accent}40`} strokeWidth="0.6" />
      ))}
      {[[215,98],[232,98],[249,98],[215,155],[232,155],[249,155]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="14" height="8" rx="1.5" fill="#040d1a" stroke={`${accent}35`} strokeWidth="0.6" />
      ))}
      {[[110,175],[130,175],[150,175],[170,175],[190,175],[210,175]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="14" height="8" rx="1.5" fill="#040d1a" stroke={`${accent}30`} strokeWidth="0.6" />
      ))}
      {/* Inspection scan beam */}
      <rect x="60" y="78" width="240" height="4" fill={`${accent}30`} rx="1">
        <animateTransform attributeName="transform" type="translate" values="0,0; 0,176; 0,0" dur="3s" repeatCount="indefinite" />
      </rect>
      {/* Detection markers */}
      <rect x="108" y="97" width="74" height="67" rx="3" fill="none" stroke="#00e5aa" strokeWidth="1.5" opacity="0.7" strokeDasharray="5 3">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
      </rect>
      <text x="185" y="95" fill="#00e5aa" fontSize="7" fontFamily="monospace" opacity="0.85">✓ OK</text>

      {/* Right panel — test results */}
      <rect x="316" y="78" width="148" height="280" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />
      <text x="390" y="100" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace" opacity="0.7" letterSpacing="0.5">TEST RESULTS</text>
      {[
        { label: "Solder Joint",   val: "PASS", c: "#00e5aa" },
        { label: "Component ID",   val: "PASS", c: "#00e5aa" },
        { label: "Polarity",       val: "PASS", c: "#00e5aa" },
        { label: "Bridge Test",    val: "PASS", c: "#00e5aa" },
        { label: "Missing Parts",  val: "PASS", c: "#00e5aa" },
        { label: "Tombstone",      val: "N/A",  c: "#4a6080" },
      ].map((r, i) => (
        <g key={r.label}>
          <line x1="324" y1={116+i*38} x2="456" y2={116+i*38} stroke="rgba(255,255,255,0.04)" strokeWidth="0.7" />
          <text x="330" y={134+i*38} fill="#94a3b8" fontSize="8" fontFamily="monospace" opacity="0.75">{r.label}</text>
          <text x="450" y={134+i*38} textAnchor="end" fill={r.c} fontSize="8" fontFamily="monospace" fontWeight="bold" opacity="0.9">{r.val}</text>
        </g>
      ))}

      {/* Bottom metrics */}
      <rect x="60" y="272" width="240" height="80" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
      {[
        { label: "Inspected", val: "1,248", x: 100, c: accent },
        { label: "Defects",   val: "2",     x: 180, c: "#00e5aa" },
        { label: "Yield",     val: "99.8%", x: 260, c: "#8b5cf6" },
      ].map((m) => (
        <g key={m.label}>
          <text x={m.x} y="302" textAnchor="middle" fill={m.c} fontSize="16" fontFamily="monospace" fontWeight="bold" opacity="0.9">{m.val}</text>
          <text x={m.x} y="318" textAnchor="middle" fill="#4a6080" fontSize="7" fontFamily="monospace" opacity="0.7" letterSpacing="0.5">{m.label}</text>
        </g>
      ))}

      {/* Cert badges */}
      {["IPC-A-610", "Class III", "ISO 9001"].map((c, i) => (
        <g key={c}>
          <rect x={324+i*44} y={316} width={40} height={28} rx="3" fill={`${accent}0a`} stroke={`${accent}28`} strokeWidth="0.8" />
          <text x={344+i*44} y={334} textAnchor="middle" fill={accent} fontSize="6.5" fontFamily="monospace" opacity="0.75">{c}</text>
        </g>
      ))}
    </svg>
  );
}
