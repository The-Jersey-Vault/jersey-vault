import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ReactGA from "react-ga4";

export default function useUtmTracking() {
  const location = useLocation();

  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(location.search);
      const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
      const utmData = {};
      let hasUtm = false;

      utmKeys.forEach((key) => {
        const val = searchParams.get(key);
        if (val) {
          utmData[key] = val;
          hasUtm = true;
        }
      });

      if (hasUtm) {
        // Persist campaign data in session storage for attribution during checkout
        sessionStorage.setItem("jv_utm_params", JSON.stringify(utmData));

        // Send campaign tracking event to GA4
        ReactGA.event("campaign_landing", {
          ...utmData,
          page_path: location.pathname
        });
      }
    } catch (_) {}
  }, [location]);
}
