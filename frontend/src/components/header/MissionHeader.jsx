import "./MissionHeader.css";

import useClock from "../../hooks/useClock";

import { useSearch } from "../../context/SearchContext";
import { useNotifications } from "../../context/NotificationContext";
import { useDemo } from "../../context/DemoContext";

import {
  Bell,
  Search,
  UserCircle,
  Wifi,
  Play,
  Square,
} from "lucide-react";

function MissionHeader() {

  const { time, date } = useClock();

  const {
    searchText,
    setSearchText,
  } = useSearch();

  const {
    notifications,
    setDrawerOpen,
  } = useNotifications();

  const {
    demoRunning,
    startDemo,
    stopDemo,
  } = useDemo();

  const unread = notifications.filter(
    (n) => !n.read
  ).length;

  return (

    <header className="mission-header">

      {/* LEFT */}

      <div className="left">

        <h2>AEROPULSE AI</h2>

        <span>Mission Control Center</span>

      </div>

      {/* SEARCH */}

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search Global Events..."
          value={searchText}
          onChange={(e) =>
            setSearchText(e.target.value)
          }
        />

      </div>

      {/* RIGHT */}

      <div className="right">

        {/* UTC */}

        <div className="utc">

          <strong>{time}</strong>

          <small>{date} UTC</small>

        </div>

        {/* DEMO MODE */}

        <button
          className={`demo-btn ${
            demoRunning ? "running" : ""
          }`}
          onClick={() =>
            demoRunning
              ? stopDemo()
              : startDemo()
          }
        >

          {demoRunning ? (
            <>
              <Square size={16} />
              Stop Demo
            </>
          ) : (
            <>
              <Play size={16} />
              Demo Mode
            </>
          )}

        </button>

        {/* NOTIFICATIONS */}

        <div
          className={`icon notification ${
            unread > 0 ? "bell-active" : ""
          }`}
          title="Notification Center"
          onClick={() => setDrawerOpen(true)}
        >

          <Bell size={20} />

          {unread > 0 && (

            <span className="badge">

              {unread}

            </span>

          )}

        </div>

        {/* NETWORK */}

        <div
          className="icon"
          title="Satellite Network Connected"
        >

          <Wifi size={20} />

        </div>

        {/* USER */}

        <div
          className="icon"
          title="Mission Operator"
        >

          <UserCircle size={24} />

        </div>

        {/* LIVE */}

        <div className="live">

          ● LIVE

        </div>

      </div>

    </header>

  );

}

export default MissionHeader;