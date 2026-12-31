import {
  QrCode,
  Plus,
  Palette,
  LayoutTemplate,
  BookOpen,
  ArrowUpRight,
  Globe,
  Briefcase,
  UserRound,
  Share2,
  Sparkles,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import usePageSEO from "../hooks/usePageSEO";
import "./DashboardHome.css";

function DashboardHome() {

  usePageSEO({
    title: "Free Link to QR Code Generator & Download (PNG, SVG) | Link2QR",
    description:
      "Free link to QR code generator. Convert any URL or website link to QR for free, customize with logos, colors, and frames, and download PNG or SVG with no sign-up.",
    keywords:
      "free link to qr, free link to qr code, convert link to qr free, url to qr code free, free qr code generator, free qr download, free qr generate, custom qr code with logo, download qr code png svg"
  });

  const quickActions = [
    {
      title: "Create QR",
      description: "Convert any link to QR for free",
      icon: QrCode,
      link: "/create",
      color: "purple"
    },
    {
      title: "Templates",
      description: "Explore ready-made designs",
      icon: LayoutTemplate,
      link: "/templates",
      color: "blue"
    }
  ];

  const templates = [
    {
      title: "Business QR",
      description: "Professional business design",
      icon: Briefcase,
      color: "purple"
    },
    {
      title: "Website QR",
      description: "Convert your website link to QR",
      icon: Globe,
      color: "blue"
    },
    {
      title: "Social Media QR",
      description: "Connect your social profiles",
      icon: Share2,
      color: "pink"
    },
    {
      title: "Contact QR",
      description: "Share contact information",
      icon: UserRound,
      color: "green"
    }
  ];

  const designs = [
    { title: "Modern Dots", style: "dots" },
    { title: "Gradient Style", style: "gradient" },
    { title: "Classic Style", style: "classic" }
  ];

  const steps = [
    "Enter your website or link",
    "Generate your QR code for free",
    "Customize colors, shapes and logo",
    "Download your QR code in PNG or SVG"
  ];

  const faqs = [
    {
      question: "Is Link2QR free to generate and download QR codes?",
      answer:
        "Yes. You can generate unlimited QR codes and download them for free in PNG or SVG without creating an account."
    },
    {
      question: "Which formats can I download my QR code in?",
      answer:
        "You can download custom QR codes in high-resolution PNG or scalable SVG format, and export framed QR templates as high-resolution PNGs."
    },
    {
      question: "Can I add a custom logo and colors to my QR code?",
      answer:
        "Yes. Customize dot patterns, corner shapes, solid or gradient colors, and upload your own center logo before downloading."
    },
    {
      question: "Do QR codes generated here expire?",
      answer:
        "No. Your link is encoded directly into the static QR code, so it never expires and keeps working as long as your destination URL is active."
    }
  ];

  return (
    <main className="dashboard-home">

      {/* WELCOME SECTION */}

      <section className="welcome-section">

        <div className="welcome-content">

          <span className="welcome-tag">
            <Sparkles size={15} />
            FREE ONLINE QR CODE GENERATOR
          </span>

          <h1>Free QR Code Generator &amp; Custom Design Studio</h1>

          <p>
            Convert any link to QR for free, customize with logos and gradients,
            and download high-resolution PNG or SVG with no sign-up.
          </p>

          <Link to="/create" className="create-main-btn">
            <Plus size={19} />
            Create Free QR Code
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="welcome-visual">

          <div className="welcome-qr">
            <img
              src="/logo.png"
              alt="Link2QR logo"
              className="welcome-logo-img"
            />
          </div>

          <div className="floating-icon">
            <Palette size={25} />
          </div>

          <div className="floating-sparkle">
            <Sparkles size={22} />
          </div>

        </div>

      </section>

      {/* QUICK ACTIONS */}

      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>Access your favorite tools quickly.</p>
          </div>
        </div>

        <div className="quick-actions-grid">

          {quickActions.map((item) => {

            const Icon = item.icon;

            return (
              <Link
                to={item.link}
                className="quick-action-card"
                key={item.title}
              >
                <div className={`action-icon ${item.color}`}>
                  <Icon size={25} />
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowUpRight
                  className="action-arrow"
                  size={19}
                />
              </Link>
            );

          })}

        </div>

      </section>

      {/* FEATURED TEMPLATES */}

      <section className="dashboard-section">

        <div className="section-heading">

          <div>
            <h2>Featured Templates</h2>
            <p>Choose a design for your next QR code.</p>
          </div>

          <Link to="/templates" className="view-all-link">
            View All
            <ArrowRight size={16} />
          </Link>

        </div>

        <div className="templates-grid">

          {templates.map((item) => {

            const Icon = item.icon;

            return (
              <Link
                to="/create"
                className="template-card"
                key={item.title}
              >

                <div className={`template-preview ${item.color}`}>

                  <div className="template-qr">
                    <QrCode size={75} />
                  </div>

                  <span className="template-label">
                    LINK2QR
                  </span>

                </div>

                <div className="template-info">

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <Icon size={21} />

                </div>

              </Link>
            );

          })}

        </div>

      </section>

      
{/* FEATURED TEMPLATES */}

<section className="dashboard-section">

  <div className="section-heading">

    <div>
      <h2>Featured Templates</h2>
      <p>Explore beautiful QR frame designs.</p>
    </div>

    <Link to="/templates" className="view-all-link">
      Explore More
      <ArrowRight size={16} />
    </Link>

  </div>

  <div className="templates-grid">

    {[
      { title: "Business Frame", style: "business", label: "SCAN ME" },
      { title: "Modern Frame", style: "modern", label: "SCAN HERE" },
      { title: "Creative Frame", style: "creative", label: "SCAN & CONNECT" },
      { title: "Classic Frame", style: "classic", label: "SCAN ME" }
    ].map((item) => (

      <Link
        to="/templates"
        className="template-card"
        key={item.title}
      >

        <div className={`template-preview frame-${item.style}`}>

          <div className="frame-design">

            <span className="frame-top-label">
              {item.label}
            </span>

            <div className="frame-qr">
              <QrCode size={85} strokeWidth={1.7} />
            </div>

            <span className="frame-bottom-label">
              LINK2QR
            </span>

          </div>

        </div>

        <div className="template-info">

          <div>
            <h3>{item.title}</h3>
            <p>Custom QR frame design</p>
          </div>

          <ArrowUpRight size={21} />

        </div>

      </Link>

    ))}

  </div>

</section>

      {/* QR GUIDE */}

      <section
        className="dashboard-section"
        id="qr-guide"
      >

        <div className="guide-section">

          <div className="guide-heading">

            <div>

              <span className="guide-tag">
                GETTING STARTED
              </span>

              <h2>How Link2QR Works</h2>

              <p>
                Create your customized QR code in four simple steps.
              </p>

            </div>

            <BookOpen size={45} />

          </div>

          <div className="guide-steps">

            {steps.map((step, index) => (

              <div
                className="guide-step"
                key={index}
              >

                <span className="step-number">
                  0{index + 1}
                </span>

                <p>{step}</p>

              </div>

            ))}

          </div>

          {/* START CREATING BUTTON */}

          <Link
            to="/create"
            className="guide-btn"
          >
            Start Creating
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* FAQ SECTION */}

      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know about free QR code generation and downloads.</p>
          </div>
        </div>

        <div className="faq-grid">
          {faqs.map((item) => (
            <article className="faq-card" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>

      </section>

    </main>
  );
}

export default DashboardHome;
