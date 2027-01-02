import { useState, useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import Qrcodestyling from "./Qrcodestyling.jsx";

import usePageSEO from "../hooks/usePageSEO";
import { trackEvent } from "../utils/analytics";
import "../App.css";
import "./CreateQR.css";

function CreateQR() {

  usePageSEO({
    title: "Free Link to QR Code Generator & Download (PNG, SVG) | QR Studio Pro",
    description:
      "Convert any link to QR for free. Customize colors, gradients, patterns, and logos, then download high-resolution QR codes.",
    keywords:
      "free link to qr, qr code generator, custom qr code, qr download png, qr download svg"
  });

  const [link, setLink] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [showCustomize, setShowCustomize] = useState(false);

  const qrRef = useRef(null);
  const qrCode = useRef(null);

  const [settings, setSettings] = useState({
    theme: "default",
    pattern: "square",
    qrColor: "#000000",
    bgColor: "#ffffff",
    gradient: false,
    gradientColor: "#8b5cf6",
    cornerSquare: "extra-rounded",
    cornerDot: "dot",
    cornerColor: "#000000",
    logo: "",
    logoSize: 0.3,
    margin: 10,
    exportSize: 1024
  });

  // INITIALIZE QR CODE

  useEffect(() => {

    qrCode.current = new QRCodeStyling({
      width: 300,
      height: 300,
      type: "canvas",
      data: "",

      margin: settings.margin,

      qrOptions: {
        errorCorrectionLevel: "H"
      },

      dotsOptions: {
        color: settings.qrColor,
        type: settings.pattern
      },

      backgroundOptions: {
        color: settings.bgColor
      },

      cornersSquareOptions: {
        color: settings.cornerColor,
        type: settings.cornerSquare
      },

      cornersDotOptions: {
        color: settings.cornerColor,
        type: settings.cornerDot
      },

      imageOptions: {
        crossOrigin: "anonymous",
        margin: 5,
        imageSize: settings.logoSize
      }
    });

    if (qrRef.current) {
      qrCode.current.append(qrRef.current);
    }

    return () => {
      if (qrRef.current) {
        qrRef.current.innerHTML = "";
      }
    };

  }, []);

  // UPDATE QR CODE

  useEffect(() => {

    if (!qrCode.current || !generatedLink) return;

    const dotsOptions = {
      color: settings.qrColor,
      type: settings.pattern
    };

    if (settings.gradient) {

      dotsOptions.gradient = {
        type: "linear",
        rotation: 0,
        colorStops: [
          {
            offset: 0,
            color: settings.qrColor
          },
          {
            offset: 1,
            color: settings.gradientColor
          }
        ]
      };

    }

    qrCode.current.update({

      width: 300,
      height: 300,

      data: generatedLink,
      margin: settings.margin,

      dotsOptions,

      backgroundOptions: {
        color: settings.bgColor
      },

      cornersSquareOptions: {
        color: settings.cornerColor,
        type: settings.cornerSquare
      },

      cornersDotOptions: {
        color: settings.cornerColor,
        type: settings.cornerDot
      },

      image: settings.logo || undefined,

      imageOptions: {
        crossOrigin: "anonymous",
        margin: 5,
        imageSize: settings.logoSize,
        hideBackgroundDots: true
      }

    });

  }, [generatedLink, settings]);

  // GENERATE / OPEN CUSTOMIZATION

  function generateQR() {

    const cleanLink = link.trim();

    if (!cleanLink) {
      alert("Please enter your website link.");
      return;
    }

    try {

      const validURL = new URL(cleanLink);

      if (
        validURL.protocol !== "http:" &&
        validURL.protocol !== "https:"
      ) {
        alert("Please enter a valid website URL.");
        return;
      }

      setGeneratedLink(cleanLink);
      setShowCustomize(true);
      trackEvent("generate_qr", {
        link_domain: validURL.hostname
      });

    } catch {

      alert("Please enter a valid URL including https://");

    }

  }

  // BACK TO LINK INPUT

  function handleBack() {
    setShowCustomize(false);
  }

  return (

    <div className="create-qr-page">

      {/* LINK INPUT SCREEN */}

      {!showCustomize && (

        <div className="qr-entry-screen">

          <div className="qr-heading">

            <span className="qr-entry-label">
              QR STUDIO PRO
            </span>

            <h1>Free Link to QR Code Generator</h1>

            <p>
              Convert any link to QR for free. Customize colors,
              patterns and logos, then download your QR code.
            </p>

          </div>

          <div className="qr-input-section">

            <label htmlFor="website-link">
              Enter Your Website Link
            </label>

            <input
              id="website-link"
              type="url"
              placeholder="https://example.com/"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") generateQR();
              }}
            />

            <button
              type="button"
              className="customize-main-btn"
              onClick={generateQR}
              disabled={!link.trim()}
            >
              Customize QR
              <span>→</span>
            </button>

            <p className="qr-input-note">
              Enter your link and click Customize QR to continue.
            </p>

          </div>

        </div>

      )}

      {/* CUSTOMIZATION SCREEN */}

      <div
        className={`qr-customization-wrapper ${
          showCustomize ? "show-customization" : "hide-customization"
        }`}
      >

        <Qrcodestyling
          settings={settings}
          setSettings={setSettings}
          qrCode={qrCode}
          qrRef={qrRef}
          generatedLink={generatedLink}
          onBack={handleBack}
          isVisible={showCustomize}
        />

      </div>

    </div>

  );

}

export default CreateQR;