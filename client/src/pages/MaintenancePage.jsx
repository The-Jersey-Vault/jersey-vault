import React from "react";
import { Helmet } from "react-helmet-async";
import BrandLogo from "../components/BrandLogo";

export default function MaintenancePage() {
  return (
    <>
      <Helmet>
        <title>Under Maintenance | The Jersey Vault</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <main
        style={{
          minHeight: "100vh",
          background: "#0a0a0a",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 20px",
          textAlign: "center",
          fontFamily: "'Barlow Condensed', sans-serif",
          backgroundImage:
            "radial-gradient(circle at 50% 25%, rgba(57, 255, 20, 0.08) 0%, transparent 55%)",
        }}
      >
        <div
          style={{
            maxWidth: "560px",
            width: "100%",
            background: "rgba(18, 18, 18, 0.92)",
            border: "1px solid rgba(57, 255, 20, 0.25)",
            borderRadius: "12px",
            padding: "40px 28px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.65)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
            <BrandLogo />
          </div>

          <span
            style={{
              display: "inline-block",
              padding: "4px 12px",
              borderRadius: "999px",
              background: "rgba(57, 255, 20, 0.12)",
              border: "1px solid rgba(57, 255, 20, 0.35)",
              color: "#39ff14",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Scheduled Update
          </span>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 900,
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "12px",
              lineHeight: 1.05,
            }}
          >
            Under Maintenance
          </h1>

          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: "16px",
              lineHeight: 1.6,
              color: "#b8b8b8",
              marginBottom: "24px",
            }}
          >
            We&apos;re making a few improvements behind the scenes. Please try again later — we&apos;ll be back online shortly.
          </p>

          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: "13px",
              color: "#777777",
              margin: 0,
            }}
          >
            The Jersey Vault &bull; Authentic Football Jerseys
          </p>
        </div>
      </main>
    </>
  );
}
