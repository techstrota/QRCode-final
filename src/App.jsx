
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Siderbar from "./Component/Siderbar";
import Navbar from "./Component/Navbar";
import ScrollToTop from "./Component/ScrollToTop";
import AnalyticsTracker from "./Component/AnalyticsTracker";
import Footer from "./Component/Footer";

import DashboardHome from "./Pages/DashboardHome";
import CreateQR from "./Pages/CreateQR";
import Template from "./Pages/Template";

import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`app-container ${theme}`}>
      <ScrollToTop />
      <AnalyticsTracker />

      <Siderbar
        theme={theme}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="main-content">

        <Navbar
          theme={theme}
          setTheme={setTheme}
          setSidebarOpen={setSidebarOpen}
        />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/create" element={<CreateQR />} />
            <Route path="/templates" element={<Template />} />
          </Routes>
        </main>

        <Footer />

      </div>

    </div>
  );
}

export default App;