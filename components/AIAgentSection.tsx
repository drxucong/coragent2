"use client";

import { useEffect } from "react";

const features = [
  { title: "Autonomous Schematic Generation",  desc: "Natural language requirements → validated schematics in under an hour." },
  { title: "Intelligent Component Selection",   desc: "Real-time BOM optimization across 50M+ parts database with lifecycle checks." },
  { title: "AI-Driven PCB Layout",              desc: "Automated placement and routing respecting SI, thermal and DFM rules." },
  { title: "Design for Manufacturability",      desc: "Instant DFM analysis catches issues before they enter production." },
  { title: "Signal Integrity Analysis",         desc: "AI-powered SI/PI with impedance verification and decoupling guidance." },
  { title: "Continuous Learning Pipeline",      desc: "Every assembled board refines model accuracy across the platform." },
];

export default function AIAgentSection() {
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
    <section
      id="ai-agent"
      style={{ position: "relative", padding: "120px 0 0", background: "#040e1e", overflow: "hidden" }}
    >
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
      <div style={{
        position: "absolute", top: "10%", right: "-10%",
        width: "700px", height: "700px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(33,113,232,0.05) 0%, transparent 65%)",
        filter: "blur(100px)", pointerEvents: "none",
      }} />

      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* ── Header ── */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <div className="reveal" style={{ marginBottom: "18px" }}>
            <span className="section-label">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <rect x="1" y="1" width="8" height="8" rx="1.5" stroke="#00d4ff" strokeWidth="1.2" />
                <path d="M3.5 5h3M5 3.5v3" stroke="#00d4ff" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              AI Design Platform
            </span>
          </div>
          <h2 className="reveal delay-1" style={{
            fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
            fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: "18px",
          }}>
            <span style={{ color: "#ffffff" }}>Corgent</span>{" "}
            <span className="gradient-text">AI Platform</span>
            <br />
            <span style={{ color: "#94a3b8", fontSize: "0.75em", fontWeight: 700 }}>
              From Specification to Silicon in Hours
            </span>
          </h2>
          <p className="reveal delay-2" style={{
            color: "#94a3b8", maxWidth: "540px", margin: "0 auto", lineHeight: 1.8, fontSize: "0.975rem",
          }}>
            Purpose-built on millions of real PCB designs and manufacturing outcomes.
            The Corgent AI Platform autonomously executes complete design workflows —
            delivering production-ready packages 10× faster than traditional methods.
          </p>
        </div>

        {/* ── Main platform visual + features ── */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start", marginBottom: "0" }}
          className="ai-grid"
        >

          {/* Left: Features */}
          <div className="reveal-left">
            <div style={{ display: "flex", flexDirection: "column" }}>
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className={`reveal delay-${Math.min(i + 1, 6)}`}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: "16px",
                    padding: "18px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div style={{
                    width: "22px", height: "22px", borderRadius: "50%", flexShrink: 0,
                    background: "linear-gradient(135deg, #00d4ff, #2171e8)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 2px 10px rgba(0,212,255,0.25)",
                    marginTop: "1px",
                  }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.2 2.2L8 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#e2e8f0", fontSize: "0.9rem", marginBottom: "4px" }}>
                      {f.title}
                    </div>
                    <div style={{ color: "#4a6080", fontSize: "0.82rem", lineHeight: 1.65 }}>
                      {f.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ marginTop: "36px", display: "flex", gap: "12px" }}>
              <a href="#services" className="btn-primary" style={{ fontSize: "0.875rem" }}>
                Explore Platform
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5h9M8 3l3.5 3.5L8 10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#capabilities" className="btn-secondary" style={{ fontSize: "0.875rem" }}>
                Capabilities
              </a>
            </div>
          </div>

          {/* Right: Platform Dashboard */}
          <div className="reveal-right">
            <PlatformDashboard />
          </div>
        </div>
      </div>

      {/* ── Full-width stats bar ── */}
      <div style={{
        marginTop: "80px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "#030f1f",
      }}>
        <div style={{
          maxWidth: "1280px", margin: "0 auto", padding: "0 40px",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        }}>
          {[
            { val: "10×",    lab: "Faster than traditional design",  color: "#00d4ff" },
            { val: "98.6%",  lab: "DRC first-pass accuracy",          color: "#8b5cf6" },
            { val: "50M+",   lab: "Components in AI knowledge base",  color: "#00e5aa" },
            { val: "<4hr",   lab: "Average time-to-Gerbers",          color: "#f59e0b" },
          ].map((s, i) => (
            <div key={s.val} className="reveal" style={{
              padding: "36px 0",
              paddingLeft: i > 0 ? "40px" : "0",
              borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}>
              <div style={{ fontSize: "clamp(1.8rem, 2.8vw, 2.6rem)", fontWeight: 900, color: s.color, letterSpacing: "-0.02em", lineHeight: 1, marginBottom: "8px" }}>
                {s.val}
              </div>
              <div style={{ fontSize: "0.72rem", color: "#4a6080", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {s.lab}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Platform Dashboard ── */
function PlatformDashboard() {
  const inputItems  = ["Design specifications", "Reference schematics", "Component constraints", "Target cost & volume"];
  const engineItems = ["Schematic synthesis", "Component selection", "PCB layout & routing", "DFM / DRC validation", "SI / PI analysis"];
  const outputItems = ["Production Gerbers", "Optimized BOM", "Assembly drawings", "Test specification"];

  return (
    <div style={{
      background: "#071424",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 40px 100px rgba(0,0,0,0.55), 0 0 60px rgba(0,212,255,0.04)",
    }}>
      {/* Window header */}
      <div style={{
        display: "flex", alignItems: "center", gap: "10px",
        padding: "14px 20px",
        background: "#0b1c30",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}>
        <div style={{
          width: "8px", height: "8px", borderRadius: "50%",
          background: "#00d4ff", boxShadow: "0 0 10px #00d4ff",
          animation: "glow-pulse 2s ease-in-out infinite",
        }} />
        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Corgent AI Design Platform — Active
        </span>
        <div style={{ marginLeft: "auto", display: "flex", gap: "16px" }}>
          {["IN", "AI", "OUT"].map((l, i) => (
            <span key={l} style={{
              fontSize: "0.6rem", fontWeight: 700, color: "#00d4ff",
              background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.18)",
              borderRadius: "3px", padding: "2px 6px", letterSpacing: "0.06em",
            }}>{l}</span>
          ))}
        </div>
      </div>

      {/* Current project bar */}
      <div style={{
        padding: "12px 20px",
        background: "rgba(0,212,255,0.03)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontSize: "0.75rem", color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}>
          Project: <span style={{ color: "#e2e8f0" }}>RF Power Amplifier · Rev 3.1</span>
        </span>
        <span style={{
          fontSize: "0.65rem", fontWeight: 700, color: "#00e5aa",
          background: "rgba(0,229,170,0.08)", border: "1px solid rgba(0,229,170,0.2)",
          borderRadius: "4px", padding: "2px 8px",
        }}>
          ● PROCESSING
        </span>
      </div>

      {/* 3-Phase workflow */}
      <div style={{ padding: "20px 16px 16px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 24px 1fr 24px 1fr",
          gap: "4px",
          alignItems: "start",
        }}>

          {/* Phase 1 */}
          <PhaseBlock phase="01" label="Input" color="#00d4ff" items={inputItems} />

          {/* Arrow */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "46px" }}>
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
              <path d="M1 5h12M10 2l3 3-3 3" stroke="rgba(0,212,255,0.45)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Phase 2 — AI Engine */}
          <PhaseBlock phase="AI" label="Engine" color="#8b5cf6" items={engineItems} highlight />

          {/* Arrow */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "46px" }}>
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
              <path d="M1 5h12M10 2l3 3-3 3" stroke="rgba(139,92,246,0.45)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Phase 3 */}
          <PhaseBlock phase="OUT" label="Deliverables" color="#00e5aa" items={outputItems} />
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ padding: "0 16px 16px" }}>
        <div style={{
          background: "rgba(255,255,255,0.04)",
          borderRadius: "4px",
          height: "4px",
          overflow: "hidden",
          marginBottom: "10px",
        }}>
          <div style={{
            width: "68%", height: "100%",
            background: "linear-gradient(90deg, #00d4ff, #8b5cf6)",
            borderRadius: "4px",
            boxShadow: "0 0 10px rgba(0,212,255,0.4)",
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "0.65rem", color: "#4a6080", fontFamily: "var(--font-geist-mono)" }}>
            PCB Layout 68% complete · Est. 1h 24m remaining
          </span>
          <span style={{ fontSize: "0.65rem", color: "#00d4ff", fontFamily: "var(--font-geist-mono)" }}>
            47 components placed
          </span>
        </div>
      </div>

      {/* Metrics footer */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {[
          { label: "Design Time", value: "4.2 hrs avg",  color: "#00d4ff" },
          { label: "DRC Accuracy", value: "98.6%",       color: "#00e5aa" },
          { label: "Cost Saving",  value: "Up to 31%",   color: "#8b5cf6" },
        ].map((m, i) => (
          <div
            key={m.label}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 20px",
              borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.04)" : "none",
            }}
          >
            <span style={{ fontSize: "0.72rem", color: "#4a6080" }}>{m.label}</span>
            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: m.color, fontFamily: "var(--font-geist-mono)" }}>
              {m.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhaseBlock({
  phase, label, color, items, highlight = false,
}: {
  phase: string; label: string; color: string;
  items: string[]; highlight?: boolean;
}) {
  return (
    <div style={{
      background: highlight ? `${color}09` : "rgba(255,255,255,0.02)",
      border: `1px solid ${color}${highlight ? "28" : "18"}`,
      borderRadius: "10px",
      padding: "12px 10px",
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: "6px",
        marginBottom: "10px",
        paddingBottom: "8px",
        borderBottom: `1px solid ${color}15`,
      }}>
        <span style={{
          fontSize: "0.58rem", fontWeight: 800, color,
          background: `${color}14`, border: `1px solid ${color}28`,
          borderRadius: "3px", padding: "2px 5px", letterSpacing: "0.06em",
        }}>
          {phase}
        </span>
        <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          {label}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {items.map((item) => (
          <div key={item} style={{
            display: "flex", alignItems: "center", gap: "6px",
            fontSize: "0.68rem", color: "#94a3b8", lineHeight: 1.3,
          }}>
            <div style={{
              width: "4px", height: "4px", borderRadius: "50%",
              background: color, opacity: 0.65, flexShrink: 0,
            }} />
            {item}
          </div>
        ))}
        {highlight && (
          <div style={{ marginTop: "4px", paddingTop: "6px", borderTop: `1px solid ${color}10` }}>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <div style={{
                width: "4px", height: "4px", borderRadius: "50%",
                background: color, animation: "glow-pulse 1.5s ease-in-out infinite",
              }} />
              <span style={{ fontSize: "0.62rem", color, opacity: 0.8, fontFamily: "var(--font-geist-mono)" }}>
                running...
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
