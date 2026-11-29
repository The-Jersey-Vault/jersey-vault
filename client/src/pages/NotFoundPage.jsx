import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import BrandLogo from "../components/BrandLogo";

export default function NotFoundPage() {
  return (
    <main id="main-content" style={{ minHeight: "100vh", background: "#070707", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center", fontFamily: "'Barlow', sans-serif" }}>
      <Helmet>
        <title>404 - Page Not Found | The Jersey Vault</title>
        <meta name="description" content="Sorry, the football jersey or page you are looking for is offside or does not exist. Browse our authentic football jerseys at The Jersey Vault." />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      
      <div style={{ marginBottom: 32 }}>
        <BrandLogo logoSize="52px" textSize="28px" style={{ justifyContent: "center" }} />
      </div>

      <div style={{ maxWidth: 540, background: "#0d0d0d", border: "1px solid #1f1f1f", borderRadius: 8, padding: "36px 24px", boxShadow: "0 20px 40px rgba(0,0,0,0.8)" }}>
        <p style={{ color: "#39ff14", fontWeight: 800, letterSpacing: 3, margin: "0 0 10px", fontSize: 14 }}>404 · PAGE NOT FOUND</p>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 8vw, 56px)", letterSpacing: 2, margin: "8px 0 16px", color: "#fff", lineHeight: 1 }}>THIS PAGE IS OFFSIDE</h1>
        <p style={{ color: "#aaa", fontSize: 15, lineHeight: 1.6, margin: "0 auto 28px" }}>
          The jersey or page you’re looking for has been moved, substituted, or blown offside. Don’t worry, you can get back in the match below!
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
          <Link to="/" style={{ background: "#39ff14", color: "#000", padding: "14px 26px", fontWeight: 900, fontSize: 14, letterSpacing: 1.5, textDecoration: "none", borderRadius: 4, transition: "transform 0.15s, background 0.15s" }}>
            HOME
          </Link>
          <Link to="/teams" style={{ border: "1px solid #39ff14", color: "#39ff14", background: "transparent", padding: "14px 26px", fontWeight: 900, fontSize: 14, letterSpacing: 1.5, textDecoration: "none", borderRadius: 4, transition: "background 0.15s, color 0.15s" }}>
            BROWSE TEAMS
          </Link>
          <Link to="/tracking" style={{ border: "1px solid #333", color: "#bbb", background: "#111", padding: "14px 22px", fontWeight: 700, fontSize: 14, letterSpacing: 1, textDecoration: "none", borderRadius: 4 }}>
            TRACK ORDER
          </Link>
        </div>
      </div>
    </main>
  );
}
