"use client";

import Image from "next/image";

const navLinks = {
  Services: ["PCBA Manufacturing", "Electronic Design", "AI Design Agent", "Quality Assurance", "Box Build"],
  Technology: ["SMT Assembly", "BGA Solutions", "AI Platform", "Inspection Systems", "Process Control"],
  Company: ["About Corgent", "Technology", "Quality Standards", "Certifications", "Careers"],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        position: "relative",
        background: "#020810",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        overflow: "hidden",
      }}
    >
      {/* Top glow line */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "600px", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.35), transparent)",
      }} />

      {/* Background grid */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.25 }} />

      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "80px 40px 44px" }}>

        {/* Main footer grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "56px",
            marginBottom: "64px",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <div style={{ marginBottom: "22px" }}>
              <Image
                src="/corgent-logo.png"
                alt="Corgent"
                width={148}
                height={38}
                style={{
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 10px rgba(0,212,255,0.25)) brightness(1.05)",
                }}
              />
            </div>

            <p style={{
              color: "#3f3f46",
              fontSize: "0.875rem",
              lineHeight: 1.78,
              maxWidth: "290px",
              marginBottom: "28px",
            }}>
              The world&apos;s most advanced AI-powered PCBA and electronic design
              engineering platform. From concept to silicon, reimagined.
            </p>

            {/* Cert badges */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {["IPC Class III", "ISO 9001", "AS9100D", "RoHS"].map((b) => (
                <span key={b} style={{
                  display: "inline-block",
                  fontSize: "0.68rem", fontWeight: 600,
                  color: "#3f3f46",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "5px",
                  padding: "3px 9px",
                  letterSpacing: "0.04em",
                }}>
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(navLinks).map(([section, links]) => (
            <div key={section}>
              <h4 style={{
                fontSize: "0.72rem", fontWeight: 700,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "20px",
              }}>
                {section}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "11px" }}>
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{
                        color: "#3f3f46",
                        textDecoration: "none",
                        fontSize: "0.86rem",
                        transition: "color 0.2s",
                        lineHeight: 1,
                      }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#a1a1aa")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#3f3f46")}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="tech-divider" style={{ marginBottom: "32px" }} />

        {/* Bottom bar */}
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap", gap: "16px",
        }}>
          <p style={{ fontSize: "0.78rem", color: "#27272a" }}>
            © {year} Corgent Holdings Limited. All rights reserved.
          </p>

          {/* Status indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.72rem", color: "#27272a" }}>
            <div style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: "#22c55e", boxShadow: "0 0 8px #22c55e",
              animation: "glow-pulse 2s ease-in-out infinite",
            }} />
            All Systems Operational
          </div>

          {/* Legal links */}
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms of Service", "Quality Policy"].map((l) => (
              <a key={l} href="#" style={{
                fontSize: "0.75rem", color: "#27272a",
                textDecoration: "none", transition: "color 0.2s",
              }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#52525b")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#27272a")}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Corner decoration */}
      <div style={{ position: "absolute", bottom: 0, right: 0, opacity: 0.05, pointerEvents: "none" }}>
        <svg width="320" height="220" viewBox="0 0 320 220" fill="none">
          <path d="M0 110 L110 110 L110 0 L220 0 L220 165 L320 165" stroke="#00d4ff" strokeWidth="1" fill="none" />
          <circle cx="110" cy="110" r="5" fill="#00d4ff" />
          <circle cx="220" cy="0"   r="3.5" fill="#00d4ff" />
          <circle cx="220" cy="165" r="5" fill="#8b5cf6" />
          <rect x="200" y="145" width="40" height="40" rx="3" stroke="#00d4ff" strokeWidth="0.8" fill="none" />
        </svg>
      </div>
    </footer>
  );
}
