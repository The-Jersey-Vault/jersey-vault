import React from "react";
import { useLocation } from "react-router-dom";

export default function FloatingContactButton() {
  const location = useLocation();

  // If already on the contact page or admin page, hide the floating button
  if (location.pathname === "/contact" || location.pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <a
      href="https://wa.me/917029786817?text=Hi%20The%20Jersey%20Vault%2C%20I%20have%20a%20question%20about%20your%20jerseys!"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      style={{
        position: "fixed",
        bottom: "24px",
        left: "24px",
        background: "#25D366",
        color: "#fff",
        borderRadius: "28px",
        padding: "10px 18px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        textDecoration: "none",
        fontWeight: 800,
        fontSize: "13px",
        fontFamily: "'Barlow', sans-serif",
        letterSpacing: "0.5px",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.45), 0 0 12px rgba(37, 211, 102, 0.35)",
        zIndex: 9998,
        transition: "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease"
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "scale(1.06) translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(37, 211, 102, 0.5)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.45), 0 0 12px rgba(37, 211, 102, 0.35)";
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
      </svg>
      <span>WHATSAPP SUPPORT</span>
    </a>
  );
}
