import { trackEvent } from "../utils/analytics";
import "./Footer.css";

const TECHSTROTA_URL = "https://www.techstrota.com";

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <p className="footer-credit">
          Developed with <span aria-label="love">🫶</span> by{" "}
          <a
            href={TECHSTROTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-brand-link"
            onClick={() => trackEvent("click_techstrota", { location: "footer" })}
          >
            Techstrota
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
