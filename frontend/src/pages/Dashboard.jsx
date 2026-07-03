import "./Dashboard.css";

import KPICard from "../components/dashboard/KPICard";
import WorldMapCard from "../components/dashboard/WorldMapCard";
import AIBriefCard from "../components/dashboard/AIBriefCard";
import AIEngineCard from "../components/prediction/AIEngineCard";
import MissionTimeline from "../components/dashboard/MissionTimeline";
import AerospaceRibbon from "../components/dashboard/AerospaceRibbon";
import GlobalAnalytics from "../components/dashboard/GlobalAnalytics";
import LiveFeed from "../components/dashboard/LiveFeed";
import FlightOperations from "../components/operations/FlightOperations";

import { useEvents } from "../context/EventContext";

function Dashboard() {

  const { events } = useEvents();

  const activeEvents = events.length;

  const criticalAlerts = events.filter(
    (e) => e.risk === "CRITICAL"
  ).length;

  const highRiskRegions = events.filter(
    (e) =>
      e.risk === "HIGH" ||
      e.risk === "CRITICAL"
  ).length;

  const confidence = Math.min(
    99,
    85 + activeEvents
  );

  return (

    <div className="dashboard">

      {/* ================= KPI ================= */}

      <section className="kpi-section">

        <KPICard
          icon="🌍"
          title="Active Events"
          value={activeEvents}
          change={`+${activeEvents}`}
        />

        <KPICard
          icon="🚨"
          title="Critical Alerts"
          value={criticalAlerts}
          change={`+${criticalAlerts}`}
        />

        <KPICard
          icon="✈"
          title="Airspace Risks"
          value={highRiskRegions}
          change={`+${highRiskRegions}`}
        />

        <KPICard
          icon="🤖"
          title="AI Confidence"
          value={`${confidence}%`}
          change="+1%"
        />

      </section>

      {/* ================= COMMAND CENTER ================= */}

     <section className="command-section">

  {/* LEFT COLUMN */}

  <div className="left-panel">

      <WorldMapCard />

      <AerospaceRibbon />

  </div>

  {/* RIGHT COLUMN */}

  <div className="right-panel">

      <AIBriefCard />

      <AIEngineCard />

      <MissionTimeline />

  </div>

</section>

<section className="flight-section">

    <FlightOperations />

</section>

      
      {/* ================= ANALYTICS ================= */}

      <section className="bottom-section">

        <GlobalAnalytics />

        <LiveFeed />

      </section>

    </div>

  );

}

export default Dashboard;