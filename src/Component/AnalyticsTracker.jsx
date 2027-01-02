import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "../utils/analytics";

/**
 * Tracks route changes in React Router and reports page_view events to GA4.
 */
function AnalyticsTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      trackPageView(`${pathname}${search}`, document.title);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname, search]);

  return null;
}

export default AnalyticsTracker;
