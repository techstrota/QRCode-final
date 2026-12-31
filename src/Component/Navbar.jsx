
import {
  Sun,
  Moon,
  Menu
} from "lucide-react";

import "./Navbar.css";

function Navbar({ theme, setTheme, setSidebarOpen }) {

  const changeTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (

    <nav className="navbar">

      {/* Mobile Toggle Button */}

      <button
        className="menu-toggle"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu size={25} />
      </button>

      <div className="navbar-brand">

        <div className="navbar-logo">
          <img
            src="/logo.png"
            alt="Link2QR logo"
            className="navbar-brand-img"
          />
        </div>

        <div className="brand-info">
          <h2>Link2QR</h2>
          <span>Free Link to QR Generator</span>
        </div>

      </div>

      <div className="navbar-actions">

        <button
          className="navbar-icon-btn theme-toggle"
          onClick={changeTheme}
          title="Change Theme"
        >

          {theme === "dark" ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}

          <span>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </span>

        </button>

      </div>

    </nav>

  );
}

export default Navbar;
