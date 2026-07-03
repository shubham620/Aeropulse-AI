import flights from "../../mock/flights";
import FlightRoute from "./FlightRoute";
import FlightPlane from "./FlightPlane";

function FlightLayer() {
  return (
    <>
      {flights.map((flight) => (
        <>
          <FlightRoute
            key={`route-${flight.id}`}
            flight={flight}
          />

          <FlightPlane
            key={`plane-${flight.id}`}
            flight={flight}
          />
        </>
      ))}
    </>
  );
}

export default FlightLayer;