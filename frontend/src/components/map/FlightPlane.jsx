import { Marker } from "react-leaflet";
import L from "leaflet";
import { useEffect, useState } from "react";

const planeIcon = new L.DivIcon({
  html: `
    <div style="
      color:#00C2FF;
      font-size:24px;
      text-shadow:0 0 12px #00C2FF;
      transition:transform .2s;
    ">
      ✈
    </div>
  `,
  className: "",
  iconSize: [30, 30],
});

function interpolate(start, end, t) {
  return [
    start[0] + (end[0] - start[0]) * t,
    start[1] + (end[1] - start[1]) * t,
  ];
}

function FlightPlane({ flight }) {
  const [position, setPosition] = useState(flight.path[0]);

  useEffect(() => {
    let segment = 0;
    let progress = 0;

    const timer = setInterval(() => {
      const start = flight.path[segment];
      const end = flight.path[segment + 1];

      if (!end) {
        segment = 0;
        progress = 0;
        return;
      }

      progress += 0.01;

      if (progress >= 1) {
        progress = 0;
        segment++;
      }

      setPosition(interpolate(start, end, progress));
    }, 30);

    return () => clearInterval(timer);
  }, [flight]);

  return (
    <Marker
      position={position}
      icon={planeIcon}
    />
  );
}

export default FlightPlane;