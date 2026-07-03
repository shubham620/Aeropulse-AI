import { Polyline, Tooltip } from "react-leaflet";

function FlightRoute({ flight }) {
  return (
    <Polyline
      positions={flight.path}
      pathOptions={{
        color:
          flight.status === "NORMAL"
            ? "#00C2FF"
            : "#35D07F",
        weight: 3,
        opacity: 0.9,
      }}
    >
      <Tooltip direction="center" permanent>
        ✈ {flight.flight}
      </Tooltip>
    </Polyline>
  );
}

export default FlightRoute;