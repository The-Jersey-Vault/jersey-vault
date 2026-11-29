import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop:
 * Automatically resets scroll position to the very top (x: 0, y: 0) on every route or search navigation.
 * Handles:
 * 1. Standard window scroll
 * 2. DocumentElement & Body scroll offsets
 * 3. Mobile WebKit/Android viewports
 * 4. Disables automatic browser scrollRestoration so back/forward or new page transitions don't retain bottom scroll
 * 5. Respects hash anchors (e.g. #main-content) when present
 */
export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    // Disable default browser scroll restoration on SPAs
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      try {
        window.history.scrollRestoration = "manual";
      } catch (_) {}
    }
  }, []);

  useEffect(() => {
    // If navigating to a specific hash on the page, let it scroll to that element
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // Scroll window to top immediately
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" in window ? "instant" : "auto"
    });

    // Also reset documentElement and body (safeguard for mobile Safari/Chrome & overflow wrappers)
    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
    if (document.body) {
      document.body.scrollTop = 0;
    }

    // Double-check on next frame in case async layout/images push the viewport down
    const rafId = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname, search, hash]);

  return null;
}
