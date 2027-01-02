import { useState, useRef, useEffect } from "react";
import { toPng } from "html-to-image";
import { Upload, Download, Check, Palette, QrCode, Type } from "lucide-react";

import usePageSEO from "../hooks/usePageSEO";
import { trackEvent } from "../utils/analytics";
import QRFramePreview from "../Component/QRFramePreview";
import "./Template.css";

const frames = [
  {
    id: 9,
    name: "Scanner Brackets",
    className: "frame-brackets",
    layout: "brackets",
    category: "Modern",
    defaultLabel: "SCAN ME",
  },
  {
    id: 10,
    name: "Bottom Ribbon",
    className: "frame-ribbon-bottom",
    layout: "ribbon-bottom",
    category: "Business",
    defaultLabel: "SCAN ME",
  },
  {
    id: 11,
    name: "Menu Header",
    className: "frame-ribbon-top",
    layout: "ribbon-top",
    category: "Business",
    defaultLabel: "SCAN FOR MENU",
  },
  {
    id: 12,
    name: "Phone Mockup",
    className: "frame-phone",
    layout: "phone",
    category: "Modern",
    defaultLabel: "OPEN LINK",
  },
  {
    id: 13,
    name: "Polaroid Card",
    className: "frame-polaroid",
    layout: "polaroid",
    category: "Creative",
    defaultLabel: "SCAN ME",
  },
  {
    id: 14,
    name: "Promo Ticket",
    className: "frame-ticket",
    layout: "ticket",
    category: "Creative",
    defaultLabel: "SCAN & CLAIM",
  },
  {
    id: 15,
    name: "Dark Neon",
    className: "frame-neon-dark",
    layout: "neon-dark",
    category: "Modern",
    defaultLabel: "SCAN NOW",
  },
  {
    id: 16,
    name: "Speech Badge",
    className: "frame-bubble",
    layout: "bubble",
    category: "Creative",
    defaultLabel: "SCAN HERE",
  },
  {
    id: 1,
    name: "Sunset Pink",
    className: "frame-one",
    layout: "classic",
    category: "Gradient",
    defaultLabel: "SCAN ME",
  },
  {
    id: 2,
    name: "Ocean Fresh",
    className: "frame-two",
    layout: "classic",
    category: "Gradient",
    defaultLabel: "SCAN ME",
  },
  {
    id: 3,
    name: "Purple Glow",
    className: "frame-three",
    layout: "classic",
    category: "Gradient",
    defaultLabel: "SCAN ME",
  },
  {
    id: 4,
    name: "Nature Green",
    className: "frame-four",
    layout: "classic",
    category: "Gradient",
    defaultLabel: "SCAN ME",
  },
  {
    id: 5,
    name: "Golden",
    className: "frame-five",
    layout: "classic",
    category: "Gradient",
    defaultLabel: "SCAN ME",
  },
  {
    id: 6,
    name: "Black Premium",
    className: "frame-six",
    layout: "classic",
    category: "Business",
    defaultLabel: "SCAN ME",
  },
  {
    id: 7,
    name: "Sky Blue",
    className: "frame-seven",
    layout: "classic",
    category: "Gradient",
    defaultLabel: "SCAN ME",
  },
  {
    id: 8,
    name: "Amber & Blue Split",
    className: "frame-eight",
    layout: "classic",
    category: "Business",
    defaultLabel: "SCAN ME",
  },
];

const categories = ["All", "Modern", "Business", "Creative", "Gradient"];
const labelPresets = [
  "SCAN ME",
  "SCAN FOR MENU",
  "CONNECT WI-FI",
  "PAY HERE",
  "FOLLOW US",
];

function Template() {
  usePageSEO({
    title: "Free QR Code Frames & Templates | Download PNG | Link2QR",
    description:
      "Add stylish frames to your QR code for free. Upload your QR image, choose from 16 modern, business, and creative templates, customize text, and download PNG.",
    keywords:
      "free link to qr, free qr code templates, qr code frames free, free qr download, scan me qr frame download, custom qr frame png",
  });

  const [qrImage, setQrImage] = useState(null);
  const [selectedFrame, setSelectedFrame] = useState(9);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [frameLabel, setFrameLabel] = useState("SCAN ME");
  const [fileName, setFileName] = useState("");

  const frameRef = useRef(null);
  const imageUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (imageUrlRef.current) {
        URL.revokeObjectURL(imageUrlRef.current);
      }
    };
  }, []);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid QR image");
      return;
    }

    if (imageUrlRef.current) {
      URL.revokeObjectURL(imageUrlRef.current);
    }

    const url = URL.createObjectURL(file);
    imageUrlRef.current = url;
    setQrImage(url);
    setFileName(file.name);
  };

  const activeFrame = frames.find((f) => f.id === selectedFrame) || frames[0];

  const filteredFrames =
    selectedCategory === "All"
      ? frames
      : frames.filter((f) => f.category === selectedCategory);

  const handleDownload = async () => {
    if (!qrImage || !frameRef.current) {
      alert("Please upload QR Code first");
      return;
    }

    try {
      const dataUrl = await toPng(frameRef.current, {
        pixelRatio: 3,
        style: {
          fontFamily: "Arial, Helvetica, sans-serif",
        },
      });

      const link = document.createElement("a");
      link.download = `QR-${activeFrame.name.replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();

      trackEvent("download_framed_qr", {
        frame_name: activeFrame.name,
        frame_category: activeFrame.category,
      });
    } catch (error) {
      console.error("Download error:", error);
      alert("QR Download failed!");
    }
  };

  return (
    <div className="template-page">
      {/* Header */}
      <div className="template-header">
        <div>
          <h1>Free QR Code Templates &amp; Frames</h1>
          <p>
            Choose from {frames.length} modern, business, and creative QR frames
            and download PNG for free
          </p>
        </div>

        <div className="template-icon">
          <Palette size={25} />
        </div>
      </div>

      {/* Upload Section */}
      <div className="template-upload">
        <div className="upload-icon">
          <Upload size={27} />
        </div>

        <div className="upload-details">
          <h3>Upload Your QR Code</h3>
          <p>Upload your downloaded QR image here</p>
          {fileName && <small>{fileName}</small>}
        </div>

        <label className="upload-btn">
          <Upload size={18} />
          Upload QR
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleUpload}
            hidden
          />
        </label>
      </div>

      {/* Custom Frame Text & Category Filters */}
      <div className="template-controls-bar">
        <div className="label-editor">
          <label htmlFor="frame-cta-input">
            <Type size={16} />
            Frame Text
          </label>
          <input
            id="frame-cta-input"
            type="text"
            maxLength={28}
            value={frameLabel}
            onChange={(e) => setFrameLabel(e.target.value)}
            placeholder="SCAN ME"
          />
          <div className="label-presets">
            {labelPresets.map((preset) => (
              <button
                key={preset}
                type="button"
                className={`preset-chip${frameLabel === preset ? " active" : ""}`}
                onClick={() => setFrameLabel(preset)}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div
          className="category-filters"
          role="tablist"
          aria-label="Template categories"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`category-pill${selectedCategory === cat ? " active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Frames */}
      <div className="frames-heading">
        <div>
          <h3>Choose Your Frame</h3>
          <p>{filteredFrames.length} distinct frame styles available</p>
        </div>

        <span>{frames.length} Templates</span>
      </div>

      <div className="frames-grid">
        {filteredFrames.map((frame) => (
          <div
            key={frame.id}
            className={`frame-card ${
              selectedFrame === frame.id ? "active-frame" : ""
            }`}
            onClick={() => setSelectedFrame(frame.id)}
          >
            <div className="frame-card-title">
              <div>
                <h4>{frame.name}</h4>
                <span className="frame-category-tag">{frame.category}</span>
              </div>

              {selectedFrame === frame.id && (
                <span className="frame-check">
                  <Check size={14} />
                </span>
              )}
            </div>

            <div className="mini-frame-area">
              <QRFramePreview
                frame={frame}
                qrImage={qrImage}
                label={frameLabel}
              />
            </div>

            <button className="select-frame-btn" type="button">
              {selectedFrame === frame.id ? "Selected" : "Select Frame"}
            </button>
          </div>
        ))}
      </div>

      <div className="final-preview-section">
        <h3>Final QR Preview</h3>

        {qrImage ? (
          <>
            <div className="download-capture-area" ref={frameRef}>
              <QRFramePreview
                frame={activeFrame}
                qrImage={qrImage}
                label={frameLabel}
                isFinal
              />
            </div>

            <div>
              <p className="selected-name">Selected: {activeFrame.name}</p>

              <button
                className="final-download-btn"
                type="button"
                onClick={handleDownload}
              >
                <Download size={19} />
                Download Framed QR
              </button>
            </div>
          </>
        ) : (
          <div className="empty-final-preview">
            <QrCode size={55} />
            <p>Upload QR Code to see final preview</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Template;
