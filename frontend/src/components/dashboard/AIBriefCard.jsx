import "./AIBriefCard.css";
import { useEvents } from "../../context/EventContext";

function AIBriefCard() {
  const { selectedEvent } = useEvents();

  // Dynamic risk color
  const riskColor = {
    CRITICAL: "#FF3B30",
    HIGH: "#FF5C5C",
    MEDIUM: "#FFB547",
    LOW: "#35D07F",
    SAFE: "#00C2FF",
  };

  // Dynamic recommendation
  const recommendation = {
    CRITICAL: "Immediately avoid the affected airspace. Issue rerouting instructions to all flights.",
    HIGH: "Alternative routes are recommended. Increase monitoring frequency.",
    MEDIUM: "Continue monitoring the region. Flight operations may continue with caution.",
    LOW: "Normal operations can continue. Keep observing the situation.",
    SAFE: "This corridor is considered safe for flight operations.",
  };

  return (
    <div className="brief-card">

      <div className="brief-title">
        🤖 AI Command Brief
      </div>

      <div
        className="risk-box"
        style={{
          borderLeft: `6px solid ${riskColor[selectedEvent.risk]}`,
        }}
      >
        <p>GLOBAL RISK</p>

        <h2
          style={{
            color: riskColor[selectedEvent.risk],
          }}
        >
          {selectedEvent.risk}
        </h2>
      </div>

      <div className="section">
        <h3>Current Event</h3>

        <p>
          <strong>{selectedEvent.title}</strong>
        </p>

        <p>📍 {selectedEvent.country}</p>
      </div>

      <div className="section">
        <h3>AI Summary</h3>

        <p>{selectedEvent.description}</p>
      </div>

      <div className="section">
        <h3>Recommendation</h3>

        <p>{recommendation[selectedEvent.risk]}</p>
      </div>

      <div className="confidence">

        <span>AI Confidence</span>

        <div className="progress">

          <div
            className="fill"
            style={{
              width:
                selectedEvent.risk === "CRITICAL"
                  ? "99%"
                  : selectedEvent.risk === "HIGH"
                  ? "96%"
                  : selectedEvent.risk === "MEDIUM"
                  ? "90%"
                  : selectedEvent.risk === "LOW"
                  ? "87%"
                  : "93%",
            }}
          ></div>

        </div>

        <strong>
          {selectedEvent.risk === "CRITICAL"
            ? "99%"
            : selectedEvent.risk === "HIGH"
            ? "96%"
            : selectedEvent.risk === "MEDIUM"
            ? "90%"
            : selectedEvent.risk === "LOW"
            ? "87%"
            : "93%"}
        </strong>

      </div>

    </div>
  );
}

export default AIBriefCard;