"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const links = [
  { label: "Services",      href: "#services" },
  { label: "AI Agent",      href: "#ai-agent" },
  { label: "Capabilities",  href: "#capabilities" },
  { label: "Process",       href: "#process" },
  { label: "About",         href: "#about" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position:   "fixed",
        top: 0, left: 0, right: 0,
        zIndex:     100,
        transition: "background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
        background: scrolled ? "rgba(2,10,28,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(24px) saturate(160%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px) saturate(160%)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 1px 40px rgba(0,0,0,0.6)" : "none",
      }}
    >
      <nav
        style={{
          maxWidth:  "1280px",
          margin:    "0 auto",
          padding:   "0 40px",
          height:    "72px",
          display:   "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* ── Logo ── */}
        <a href="#" style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}>
          <Image
            src="/corgent-logo.png"
            alt="Corgent"
            width={148}
            height={38}
            priority
            style={{
              objectFit: "contain",
              filter: "drop-shadow(0 0 10px rgba(0,212,255,0.3)) brightness(1.05)",
            }}
          />
        </a>

        {/* ── Desktop Links ── */}
        <div
          className="hidden-mobile"
          style={{ display: "flex", alignItems: "center", gap: "32px" }}
        >
          {links.map((l) => (
            <a key={l.label} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        {/* ── CTA + Hamburger ── */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
          <a
            href="#ai-agent"
            className="btn-primary hidden-mobile"
            style={{ fontSize: "0.85rem", padding: "10px 22px" }}
          >
            Get Started
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1.5 6.5h10M7.5 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="show-mobile"
            style={{
              display:    "none",
              background: "rgba(255,255,255,0.05)",
              border:     "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px",
              cursor:     "pointer",
              color:      "#a1a1aa",
              padding:    "7px",
              lineHeight: 0,
            }}
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {menuOpen ? (
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div
          style={{
            background:      "rgba(8,8,8,0.97)",
            backdropFilter:  "blur(24px)",
            borderTop:       "1px solid rgba(255,255,255,0.06)",
            padding:         "16px 40px 28px",
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display:        "block",
                padding:        "13px 0",
                color:          "#a1a1aa",
                textDecoration: "none",
                fontWeight:     500,
                fontSize:       "1rem",
                borderBottom:   "1px solid rgba(255,255,255,0.04)",
                transition:     "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#ffffff")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#a1a1aa")}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#ai-agent"
            onClick={() => setMenuOpen(false)}
            className="btn-primary"
            style={{ marginTop: "16px", width: "100%", justifyContent: "center", fontSize: "0.9rem" }}
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
