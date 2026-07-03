import { useState } from "react";
import "./Sidebar.css";

import logo from "../../assets/logo.png";

function Sidebar() {
  const [active, setActive] = useState("mission");

  const scrollTo = (id, menu) => {
    setActive(menu);

    if (id) {
      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }
  };

  return (
    <aside className="sidebar">

      {/* Logo */}

      <div className="logo-section">

        <img
          src={logo}
          alt="AeroPulse AI"
          className="logo"
        />

        <h2>AEROPULSE AI</h2>

        <span>Mission Control</span>

      </div>

      {/* Navigation */}

      <nav>

        <div
          className={`menu ${
            active === "mission" ? "active" : ""
          }`}
          onClick={() =>
            scrollTo("dashboard-top", "mission")
          }
        >
          🛰 Mission Control
        </div>

        <div
          className={`menu ${
            active === "map" ? "active" : ""
          }`}
          onClick={() =>
            scrollTo("global-map", "map")
          }
        >
          🌍 Global Map
        </div>

        <div
          className={`menu ${
            active === "brief" ? "active" : ""
          }`}
          onClick={() =>
            scrollTo("ai-brief", "brief")
          }
        >
          🤖 AI Briefing
        </div>

        <div
          className={`menu ${
            active === "alerts" ? "active" : ""
          }`}
          onClick={() => setActive("alerts")}
        >
          🚨 Alerts
        </div>

        <div
          className={`menu ${
            active === "reports" ? "active" : ""
          }`}
          onClick={() => setActive("reports")}
        >
          📊 Reports
        </div>

        <div
          className={`menu ${
            active === "settings" ? "active" : ""
          }`}
          onClick={() => setActive("settings")}
        >
          ⚙ Settings
        </div>

      </nav>

      {/* Footer */}

      <div className="sidebar-footer">

        <div className="status-dot"></div>

        <span>Satellite Link Active</span>

      </div>

    </aside>
  );
}

export default Sidebar;