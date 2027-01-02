
import { NavLink } from "react-router-dom";
import { trackEvent } from "../utils/analytics";

import {
  LayoutDashboard,
  QrCode,
  Palette,
  X
} from "lucide-react";

import "./siderbar.css";

function Siderbar({ theme, sidebarOpen, setSidebarOpen }) {

  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Create QR", path: "/create", icon: QrCode },
    { name: "Templates", path: "/templates", icon: Palette },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${theme} ${sidebarOpen ? "show" : ""}`}>

        <div className="sidebar-logo">

          <img
            src="/logo.png"
            alt="Link2QR logo"
            className="sidebar-brand-logo"
          />

          <h2>Link2QR</h2>

          <button
            type="button"
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>

        </div>

        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-nav">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.name}
                end={item.path === "/"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );

          })}

        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-powered-box">
            <span className="powered-by-label">Powered by</span>
            <a
              href="https://www.techstrota.com"
              target="_blank"
              rel="noopener noreferrer"
              className="powered-by-link"
              aria-label="Visit Techstrota website"
              onClick={() => trackEvent("click_techstrota", { location: "sidebar" })}
            >
              <img
                src="/techstrota-logo.png"
                alt="Techstrota logo"
                className="powered-by-logo"
              />
            </a>
          </div>
        </div>

      </aside>
    </>
  );
}

export default Siderbar;
