import { QrCode, ScanLine, Sparkles } from "lucide-react";

/**
 * Renders a QR code (or placeholder) inside the selected structural frame layout.
 */
function QRFramePreview({ frame, qrImage, label, isFinal = false }) {
  const displayLabel = label.trim() || frame.defaultLabel || "SCAN ME";
  const placeholderSize = isFinal ? 120 : 65;

  const qrElement = qrImage ? (
    <img src={qrImage} alt={`${frame.name} QR preview`} />
  ) : (
    <QrCode size={placeholderSize} className="placeholder-qr" />
  );

  if (frame.layout === "brackets") {
    return (
      <div className={`qr-frame-shell layout-brackets ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="brackets-box">
          <span className="corner-bracket tl" aria-hidden="true" />
          <span className="corner-bracket tr" aria-hidden="true" />
          <span className="corner-bracket bl" aria-hidden="true" />
          <span className="corner-bracket br" aria-hidden="true" />
          <div className="qr-white-pad">{qrElement}</div>
        </div>
        <div className="frame-pill-cta">
          <ScanLine size={isFinal ? 16 : 13} />
          <span>{displayLabel}</span>
        </div>
      </div>
    );
  }

  if (frame.layout === "ribbon-bottom") {
    return (
      <div className={`qr-frame-shell layout-ribbon-bottom ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="ribbon-qr-body">
          <div className="qr-white-pad">{qrElement}</div>
        </div>
        <div className="ribbon-footer-bar">
          <ScanLine size={isFinal ? 17 : 13} />
          <span>{displayLabel}</span>
        </div>
      </div>
    );
  }

  if (frame.layout === "ribbon-top") {
    return (
      <div className={`qr-frame-shell layout-ribbon-top ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="ribbon-top-bar">
          <Sparkles size={isFinal ? 15 : 12} />
          <span>{displayLabel}</span>
        </div>
        <div className="ribbon-top-body">
          <div className="qr-white-pad">{qrElement}</div>
        </div>
      </div>
    );
  }

  if (frame.layout === "phone") {
    return (
      <div className={`qr-frame-shell layout-phone ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="phone-notch" aria-hidden="true">
          <span className="phone-speaker" />
          <span className="phone-camera" />
        </div>
        <div className="phone-screen">
          <div className="qr-white-pad">{qrElement}</div>
          <div className="phone-cta-btn">{displayLabel}</div>
        </div>
      </div>
    );
  }

  if (frame.layout === "polaroid") {
    return (
      <div className={`qr-frame-shell layout-polaroid ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="polaroid-photo-box">
          <div className="qr-white-pad">{qrElement}</div>
        </div>
        <div className="polaroid-caption">
          <h5>{displayLabel}</h5>
          <span className="polaroid-sub">Point camera to open</span>
        </div>
      </div>
    );
  }

  if (frame.layout === "ticket") {
    return (
      <div className={`qr-frame-shell layout-ticket ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="ticket-inner">
          <div className="qr-white-pad">{qrElement}</div>
          <div className="ticket-divider" aria-hidden="true">
            <span className="ticket-notch left" />
            <span className="ticket-dashed-line" />
            <span className="ticket-notch right" />
          </div>
          <div className="ticket-label">{displayLabel}</div>
        </div>
      </div>
    );
  }

  if (frame.layout === "neon-dark") {
    return (
      <div className={`qr-frame-shell layout-neon-dark ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="neon-qr-wrap">
          <div className="qr-white-pad">{qrElement}</div>
        </div>
        <div className="neon-cta-badge">{displayLabel}</div>
      </div>
    );
  }

  if (frame.layout === "bubble") {
    return (
      <div className={`qr-frame-shell layout-bubble ${frame.className}${isFinal ? " final-frame" : ""}`}>
        <div className="bubble-top-badge">
          <span>{displayLabel}</span>
          <span className="bubble-pointer" aria-hidden="true" />
        </div>
        <div className="bubble-card-body">
          <div className="qr-white-pad">{qrElement}</div>
        </div>
      </div>
    );
  }

  // Default classic gradient/border frame
  return (
    <div className={`tech-qr-frame ${frame.className}${isFinal ? " final-frame" : ""}`}>
      <div className="tech-qr-inner">
        {qrElement}
        <h5>{displayLabel}</h5>
      </div>
    </div>
  );
}

export default QRFramePreview;
