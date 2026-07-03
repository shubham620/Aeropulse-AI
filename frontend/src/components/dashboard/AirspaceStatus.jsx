import "./AirspaceStatus.css";
import { useEvents } from "../../context/EventContext";
import { useEffect, useState } from "react";

function AirspaceStatus() {
  const { events } = useEvents();

  const [refresh, setRefresh] = useState(1.2);
  const [satellite, setSatellite] = useState("ONLINE");

  useEffect(() => {
    const radar = setInterval(() => {
      setRefresh((1 + Math.random() * 0.5).toFixed(1));
    }, 1800);

    const satelliteTimer = setInterval(() => {
      setSatellite((prev) =>
        prev === "ONLINE"
          ? "SYNCING"
          : "ONLINE"
      );
    }, 6000);

    return () => {
      clearInterval(radar);
      clearInterval(satelliteTimer);
    };
  }, []);

  const flights = 120 + events.length;

  const highRisk = events.filter(
    (e) =>
      e.risk === "HIGH" ||
      e.risk === "CRITICAL"
  ).length;

  const rerouted = Math.floor(events.length * 1.8);

  const safe = Math.max(
    18,
    35 - highRisk
  );

  return (
    <div className="status-card">

      <h3>🛰 Airspace Status</h3>

      <div className="status-grid">

        <Status
          label="Flights Active"
          value={flights}
          color="#29F18C"
        />

        <Status
          label="High Risk Regions"
          value={highRisk}
          color="#FF5757"
        />

        <Status
          label="Flights Rerouted"
          value={rerouted}
          color="#FFC247"
        />

        <Status
          label="Safe Corridors"
          value={safe}
          color="#29F18C"
        />

      </div>

      <div className="system-divider"/>

      <div className="system-status">

        <System
          title="Radar Refresh"
          value={`${refresh} sec`}
        />

        <System
          title="Satellite Link"
          value={satellite}
        />

        <System
          title="AI Engine"
          value="ACTIVE"
        />

        <System
          title="Weather Feed"
          value="CONNECTED"
        />

      </div>

    </div>
  );
}

function Status({ label, value, color }) {
  return (
    <div className="status-item">
      <span>{label}</span>

      <strong
        style={{
          color,
        }}
      >
        {value}
      </strong>
    </div>
  );
}

function System({ title, value }) {
  return (
    <div className="system-item">

      <span>{title}</span>

      <strong>{value}</strong>

    </div>
  );
}

export default AirspaceStatus;