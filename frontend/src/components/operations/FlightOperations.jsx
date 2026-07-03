import "./FlightOperations.css";
import flightOperations from "../../data/flightOperations";

function FlightOperations() {
  return (
    <div className="operations-card">

      <div className="operations-header">

        <h3>✈ Flight Operations</h3>

        <span>LIVE</span>

      </div>

      <div className="operations-table">

        <div className="operations-head">

          <span>Flight</span>
          <span>Route</span>
          <span>Status</span>
          <span>ETA</span>
          <span>Risk</span>

        </div>

        {flightOperations.map((flight) => (

          <div
            key={flight.id}
            className="operations-row"
          >

            <span className="flight-id">
              {flight.flight}
            </span>

            <span>
              {flight.route}
            </span>

            <span
              className={`status ${flight.status.toLowerCase()}`}
            >
              {flight.status}
            </span>

            <span>
              {flight.eta}
            </span>

            <span
              className={`risk ${flight.risk.toLowerCase()}`}
            >
              {flight.risk}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default FlightOperations;