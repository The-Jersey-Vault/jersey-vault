import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import BrandLogo from "../components/BrandLogo";
import { supabase } from "../supabase";

export default function MaintenancePage({
  maintenanceEnabled = true,
  session = null,
  isAdminVerified = false,
  onToggleMaintenance,
  onSignOut,
}) {
  const [authBusy, setAuthBusy] = useState(false);
  const [toggleBusy, setToggleBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleAdminSignIn = async () => {
    setErrorMsg("");
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.href },
      });
      if (error) {
        setErrorMsg(error.message || "Google sign-in failed.");
      }
    } catch (err) {
      setErrorMsg(err?.message || "Google sign-in failed.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleToggle = async () => {
    if (!onToggleMaintenance) return;
    setErrorMsg("");
    setToggleBusy(true);
    try {
      await onToggleMaintenance(!maintenanceEnabled);
    } catch (err) {
      setErrorMsg(err?.message || "Failed to update maintenance mode.");
    } finally {
      setToggleBusy(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMsg("");
    if (onSignOut) {
      await onSignOut();
    } else {
      await supabase.auth.signOut();
    }
  };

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
              marginBottom: "28px",
            }}
          >
            We&apos;re making a few improvements behind the scenes. Please try again later — we&apos;ll be back online shortly.
          </p>

          {errorMsg && (
            <div
              role="alert"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "14px",
                color: "#ff6b6b",
                background: "rgba(255, 68, 68, 0.1)",
                border: "1px solid rgba(255, 68, 68, 0.3)",
                borderRadius: "8px",
                padding: "10px 14px",
                marginBottom: "18px",
              }}
            >
              {errorMsg}
            </div>
          )}

          {isAdminVerified ? (
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "20px",
                marginTop: "8px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "14px",
                  color: "#39ff14",
                  marginBottom: "14px",
                }}
              >
                Admin verified. Maintenance mode is currently{" "}
                <strong>{maintenanceEnabled ? "ON" : "OFF"}</strong>.
              </p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handleToggle}
                  disabled={toggleBusy}
                  style={{
                    background: maintenanceEnabled ? "#39ff14" : "#ff4444",
                    color: "#000000",
                    border: "none",
                    borderRadius: "6px",
                    padding: "10px 20px",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "15px",
                    fontWeight: 800,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    cursor: toggleBusy ? "wait" : "pointer",
                  }}
                >
                  {toggleBusy
                    ? "Updating..."
                    : maintenanceEnabled
                    ? "Turn Maintenance OFF"
                    : "Turn Maintenance ON"}
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  style={{
                    background: "transparent",
                    color: "#cccccc",
                    border: "1px solid #444444",
                    borderRadius: "6px",
                    padding: "10px 16px",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : session ? (
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "20px",
                marginTop: "8px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "14px",
                  color: "#ff9f43",
                  marginBottom: "12px",
                }}
              >
                Signed-in account is not authorized as an admin.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                style={{
                  background: "transparent",
                  color: "#cccccc",
                  border: "1px solid #444444",
                  borderRadius: "6px",
                  padding: "8px 16px",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Sign out
              </button>
            </div>
          ) : (
            <div style={{ marginBottom: "16px" }}>
              <button
                type="button"
                onClick={handleAdminSignIn}
                disabled={authBusy}
                style={{
                  background: "transparent",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  borderRadius: "6px",
                  padding: "10px 18px",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  cursor: authBusy ? "wait" : "pointer",
                }}
              >
                {authBusy ? "Connecting..." : "Admin sign in"}
              </button>
            </div>
          )}

          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: "13px",
              color: "#777777",
              marginTop: "20px",
              marginBottom: 0,
            }}
          >
            The Jersey Vault &bull; Authentic Football Jerseys
          </p>
        </div>
      </main>
    </>
  );
}
