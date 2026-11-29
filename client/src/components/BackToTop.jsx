import React, { useState, useEffect } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisible, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      style={{
        position: "fixed",
        bottom: "88px",
        right: "24px",
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        background: "#111",
        border: "1px solid #39ff14",
        color: "#39ff14",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9998,
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.6), 0 0 10px rgba(57, 255, 20, 0.2)",
        transition: "all 0.2s ease",
        transform: "scale(1)"
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "scale(1.1) translateY(-2px)";
        e.currentTarget.style.background = "#39ff14";
        e.currentTarget.style.color = "#000";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.background = "#111";
        e.currentTarget.style.color = "#39ff14";
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  );
}
