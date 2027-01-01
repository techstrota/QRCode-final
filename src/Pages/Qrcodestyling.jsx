
import { useState } from "react";
import "./Qrcodestyling.css";
import { Link } from "react-router-dom";

function Qrcodestyling({
  settings,
  setSettings,
  qrCode,
  qrRef,
  generatedLink,
  onBack,
  isVisible
}) {

  // BRAND LOGOS
  const presetLogos = [
    { name: "WhatsApp", image: "/whatsapp.jpeg" },
    { name: "YouTube", image: "/youtube.png" },
    { name: "Instagram", image: "/instagram.jpeg" },
    { name: "Google Pay", image: "/googlepay.jpeg" },
    { name: "Paytm", image: "/paytm.png" }
  ];

  const [activeTab, setActiveTab] = useState("design");

  // UPDATE SETTINGS
  function updateSetting(name, value) {
    setSettings((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  // APPLY THEME
  function applyTheme(theme) {
    const themes = {
      default: {
        qrColor: "#000000",
        bgColor: "#ffffff",
        cornerColor: "#000000"
      },
      midnight: {
        qrColor: "#ffffff",
        bgColor: "#172033",
        cornerColor: "#8b5cf6"
      },
      sunset: {
        qrColor: "#ea580c",
        bgColor: "#fff7ed",
        cornerColor: "#c2410c"
      },
      ocean: {
        qrColor: "#0369a1",
        bgColor: "#ecfeff",
        cornerColor: "#0891b2"
      }
    };

    setSettings((prev) => ({
      ...prev,
      theme,
      ...themes[theme]
    }));
  }

  // UPLOAD CUSTOM LOGO
  function uploadLogo(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (
      ![
        "image/png",
        "image/jpeg",
        "image/svg+xml",
        "image/webp"
      ].includes(file.type)
    ) {
      alert("Please upload PNG, JPG, SVG or WebP image.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateSetting("logo", reader.result);
    };

    reader.readAsDataURL(file);
  }

  // DOWNLOAD QR CODE
  async function downloadQR(format) {
    if (!qrCode.current || !generatedLink) {
      alert("Please generate QR Code first.");
      return;
    }

    try {
      qrCode.current.update({
        width: Number(settings.exportSize),
        height: Number(settings.exportSize)
      });

      await qrCode.current.download({
        name: "my-qr-code",
        extension: format
      });

    } catch (error) {
      console.log("Download Error:", error);
      alert("QR download failed.");

    } finally {
      qrCode.current.update({
        width: 300,
        height: 300
      });
    }
  }

  return (
    <div
      className={`qr-customization ${
        isVisible
          ? "customization-visible"
          : "customization-hidden"
      }`}
    >

      {/* =================================
          HEADER
      ================================= */}

      <div className="custom-top-header">

        <button
          type="button"
          className="back-custom-btn"
          onClick={onBack}
        >
          ←
        </button>

        <h2>Customize QR</h2>

        <span className="header-space"></span>

      </div>


      {/* =================================
          MAIN TWO COLUMN LAYOUT
      ================================= */}

      <div className="qr-editor-layout">


        {/* =================================
            LEFT SIDE QR PREVIEW
        ================================= */}

        <div className="qr-preview-section">

          <div className="preview-heading">

            <h2>Your QR Code</h2>

            <span className="live-preview-badge">
              LIVE PREVIEW
            </span>

          </div>


          {/* PREVIEW TABS */}

          <div className="custom-preview-tabs">

            <button
              type="button"
              className={activeTab !== "logo" ? "active" : ""}
              onClick={() => setActiveTab("design")}
            >
              Classic QR
            </button>

            <button
              type="button"
              className={activeTab === "logo" ? "active" : ""}
              onClick={() => setActiveTab("logo")}
            >
              Logo QR ✨
            </button>

          </div>


          {/* QR PREVIEW */}

          <div
            className="custom-qr-preview"
            style={{
              backgroundColor: settings.bgColor
            }}
          >

            <div className="custom-qr-white-card">

              <div
                ref={qrRef}
                className="qr-render-target"
              ></div>

            </div>

            <div className="qr-ready-indicator">
              ✓
            </div>

          </div>


          <p className="custom-preview-status">
            Your QR Code is ready!
          </p>


          {/* =================================
              DOWNLOAD SECTION
          ================================= */}

          <div className="custom-download-section">

            <h3>Download Your QR Code</h3>

            <p>Choose your preferred format</p>


            <div className="custom-download-buttons">

              <button
                type="button"
                onClick={() => downloadQR("png")}
              >
                ↓ Download PNG
              </button>

              <button
                type="button"
                onClick={() => downloadQR("svg")}
              >
                ↓ Download SVG
              </button>

            </div>


            {/* =================================
                EXPLORE TEMPLATES BUTTON
            ================================= */}

            <Link
              to="/templates"
              className="custom-template-btn"
            >

              <span>🎨</span>

              Explore QR Templates

              <span>→</span>

            </Link>

          </div>

        </div>


        {/* =================================
            RIGHT SIDE CUSTOMIZATION
        ================================= */}

        <div className="qr-features-section">


          <div className="custom-header">

            <h2>QR Customization</h2>

            <span>13 Features</span>

          </div>


          {/* =================================
              CUSTOMIZATION TABS
          ================================= */}

          <div className="custom-tabs">

            <button
              type="button"
              className={
                activeTab === "design"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() => setActiveTab("design")}
            >
              Design
            </button>

            <button
              type="button"
              className={
                activeTab === "logo"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() => setActiveTab("logo")}
            >
              Logo & Style
            </button>

            <button
              type="button"
              className={
                activeTab === "export"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() => setActiveTab("export")}
            >
              Export
            </button>

          </div>


          {/* =================================
              DESIGN TAB
          ================================= */}

          {activeTab === "design" && (

            <div className="tab-content">


              {/* THEME PRESETS */}

              <div className="setting-group">

                <label>1. Theme Presets</label>

                <div className="theme-options">

                  {["default", "midnight", "sunset", "ocean"].map(
                    (theme) => (

                      <button
                        type="button"
                        key={theme}
                        className={`theme-btn ${
                          settings.theme === theme ? "active" : ""
                        }`}
                        onClick={() => applyTheme(theme)}
                      >
                        {theme}
                      </button>

                    )
                  )}

                </div>

              </div>


              {/* QR PATTERN */}

              <div className="setting-group">

                <label>2. QR Pattern</label>

                <select
                  value={settings.pattern}
                  onChange={(e) =>
                    updateSetting("pattern", e.target.value)
                  }
                >

                  <option value="square">Square</option>
                  <option value="rounded">Rounded</option>
                  <option value="dots">Dots</option>
                  <option value="extra-rounded">Extra Rounded</option>
                  <option value="classy">Classy</option>
                  <option value="classy-rounded">Classy Rounded</option>

                </select>

              </div>


              {/* QR COLOR */}

              <div className="setting-group">

                <label>3. QR Color</label>

                <div className="color-control">

                  <input
                    type="color"
                    value={settings.qrColor}
                    onChange={(e) =>
                      updateSetting("qrColor", e.target.value)
                    }
                  />

                  <span>{settings.qrColor}</span>

                </div>

              </div>


              {/* BACKGROUND COLOR */}

              <div className="setting-group">

                <label>4. Background Color</label>

                <div className="color-control">

                  <input
                    type="color"
                    value={settings.bgColor}
                    onChange={(e) =>
                      updateSetting("bgColor", e.target.value)
                    }
                  />

                  <span>{settings.bgColor}</span>

                </div>

              </div>


              {/* QR GRADIENT */}

              <div className="setting-group">

                <label>5. QR Gradient</label>

                <label className="toggle-option">

                  <input
                    type="checkbox"
                    checked={settings.gradient}
                    onChange={(e) =>
                      updateSetting("gradient", e.target.checked)
                    }
                  />

                  Enable Gradient

                </label>

              </div>


              {/* GRADIENT END COLOR */}

              {settings.gradient && (

                <div className="setting-group">

                  <label>6. Gradient End Color</label>

                  <input
                    type="color"
                    value={settings.gradientColor}
                    onChange={(e) =>
                      updateSetting("gradientColor", e.target.value)
                    }
                  />

                </div>

              )}

            </div>

          )}


          {/* =================================
              LOGO & STYLE TAB
          ================================= */}

          {activeTab === "logo" && (

            <div className="tab-content">


              {/* CORNER SQUARE */}

              <div className="setting-group">

                <label>7. Corner Square Style</label>

                <select
                  value={settings.cornerSquare}
                  onChange={(e) =>
                    updateSetting("cornerSquare", e.target.value)
                  }
                >

                  <option value="square">Square</option>
                  <option value="dot">Dot</option>
                  <option value="extra-rounded">Rounded</option>

                </select>

              </div>


              {/* CORNER DOT */}

              <div className="setting-group">

                <label>8. Corner Dot Style</label>

                <select
                  value={settings.cornerDot}
                  onChange={(e) =>
                    updateSetting("cornerDot", e.target.value)
                  }
                >

                  <option value="dot">Dot</option>
                  <option value="square">Square</option>

                </select>

              </div>


              {/* CORNER COLOR */}

              <div className="setting-group">

                <label>9. Corner Color</label>

                <input
                  type="color"
                  value={settings.cornerColor}
                  onChange={(e) =>
                    updateSetting("cornerColor", e.target.value)
                  }
                />

              </div>


              {/* BRAND LOGOS */}

              <div className="setting-group">

                <label>10. Choose Brand Logo</label>

                <div className="brand-logo-grid">

                  {presetLogos.map((logo) => (

                    <button
                      key={logo.name}
                      type="button"
                      className={`brand-logo-option ${
                        settings.logo === logo.image ? "selected" : ""
                      }`}
                      onClick={() =>
                        updateSetting(
                          "logo",
                          settings.logo === logo.image
                            ? ""
                            : logo.image
                        )
                      }
                    >

                      <img
                        src={logo.image}
                        alt={logo.name}
                      />

                      <span>{logo.name}</span>

                    </button>

                  ))}

                </div>

              </div>


              {/* UPLOAD LOGO */}

              <div className="setting-group">

                <label>11. Upload Custom Logo</label>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp"
                  onChange={uploadLogo}
                />

                {settings.logo && (

                  <div className="logo-preview">

                    <img
                      src={settings.logo}
                      alt="Selected Logo"
                    />

                    <button
                      type="button"
                      className="remove-logo"
                      onClick={() => updateSetting("logo", "")}
                    >
                      Remove Logo
                    </button>

                  </div>

                )}

              </div>


              {/* LOGO SIZE */}

              <div className="setting-group">

                <label>
                  Logo Size: {Math.round(settings.logoSize * 100)}%
                </label>

                <input
                  type="range"
                  min="0.1"
                  max="0.4"
                  step="0.05"
                  value={settings.logoSize}
                  onChange={(e) =>
                    updateSetting("logoSize", Number(e.target.value))
                  }
                />

              </div>

            </div>

          )}


          {/* =================================
              EXPORT TAB
          ================================= */}

          {activeTab === "export" && (

            <div className="tab-content">


              {/* QR MARGIN */}

              <div className="setting-group">

                <label>
                  QR Margin: {settings.margin}
                </label>

                <input
                  type="range"
                  min="0"
                  max="30"
                  value={settings.margin}
                  onChange={(e) =>
                    updateSetting("margin", Number(e.target.value))
                  }
                />

              </div>


              {/* EXPORT SIZE */}

              <div className="setting-group">

                <label>Export Size</label>

                <select
                  value={settings.exportSize}
                  onChange={(e) =>
                    updateSetting(
                      "exportSize",
                      Number(e.target.value)
                    )
                  }
                >

                  <option value="512">512 × 512</option>
                  <option value="1024">1024 × 1024</option>
                  <option value="2048">2048 × 2048</option>

                </select>

              </div>


              {/* DOWNLOAD FORMAT */}

              <div className="setting-group">

                <label>Download Format</label>

                <div className="custom-download-buttons">

                  <button
                    type="button"
                    onClick={() => downloadQR("png")}
                  >
                    Download PNG
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadQR("svg")}
                  >
                    Download SVG
                  </button>

                </div>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Qrcodestyling;
