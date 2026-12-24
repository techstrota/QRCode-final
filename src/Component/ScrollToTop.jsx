import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scrolls the viewport and any scrollable layout containers to the top on route changes.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    const scrollAllToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      const containers = document.querySelectorAll(".main-content, .page-content");
      containers.forEach((el) => {
        el.scrollTop = 0;
      });
    };

    scrollAllToTop();
    const frameId = window.requestAnimationFrame(scrollAllToTop);

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
