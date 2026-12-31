import "./Footer.css";

const TECHSTROTA_URL = "https://www.techstrota.com";

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <a
          href={TECHSTROTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-logo-link"
          aria-label="Visit Techstrota website"
        >
          <img
            src="/techstrota-logo.png"
            alt="Techstrota logo"
            className="footer-logo"
          />
        </a>

        <p className="footer-credit">
          Developed with <span aria-label="love">🫶</span> by{" "}
          <a
            href={TECHSTROTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-brand-link"
          >
            Techstrota
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
