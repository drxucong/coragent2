const items = [
  "SMT Assembly",
  "BGA Solutions",
  "IPC Class III",
  "AI Design Agent",
  "ISO 9001:2015",
  "AS9100D Certified",
  "01005 Components",
  "32-Layer PCB",
  "AOI + 3D X-Ray",
  "24hr Prototype",
  "RoHS Compliant",
  "In-Circuit Testing",
  "Signal Integrity AI",
  "DFM Analysis",
  "IATF 16949",
];

export default function TechBand() {
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        background: "#040d1c",
        borderTop:    "1px solid rgba(0,212,255,0.08)",
        borderBottom: "1px solid rgba(0,212,255,0.08)",
        padding: "18px 0",
        overflow: "hidden",
      }}
    >
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {doubled.map((item, i) => (
            <div
              key={i}
              style={{
                display:    "inline-flex",
                alignItems: "center",
                gap:        "10px",
                padding:    "0 32px",
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width:        "5px",
                  height:       "5px",
                  borderRadius: "50%",
                  background:   "#00d4ff",
                  boxShadow:    "0 0 6px #00d4ff",
                  flexShrink:   0,
                }}
              />
              <span
                style={{
                  fontSize:      "0.78rem",
                  fontWeight:    600,
                  color:         "#4a6080",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
