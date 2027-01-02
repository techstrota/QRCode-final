export const GA_MEASUREMENT_ID = "G-99Y19DTLJC";

/**
 * Sends a GA4 page_view event for SPA route transitions.
 */
export function trackPageView(path, title) {
  if (typeof window.gtag !== "function") return;

  window.gtag("event", "page_view", {
    send_to: GA_MEASUREMENT_ID,
    page_path: path,
    page_location: window.location.href,
    page_title: title || document.title
  });
}

/**
 * Sends a custom GA4 event with optional parameters.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window.gtag !== "function") return;

  window.gtag("event", eventName, {
    send_to: GA_MEASUREMENT_ID,
    ...params
  });
}
