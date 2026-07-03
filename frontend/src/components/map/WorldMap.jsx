import {
  MapContainer,
  TileLayer,
  useMap,
} from "react-leaflet";

import {
  useEffect,
} from "react";

import "leaflet/dist/leaflet.css";

import "./WorldMap.css";

import { useEvents } from "../../context/EventContext";

import EventMarker from "./EventMarker";

import FlightLayer from "./FlightLayer";

/* ----------------------------- */
/* Smart Camera Controller       */
/* ----------------------------- */

function MapController() {

  const map = useMap();

  const {
    focusedCountry,
    filteredEvents,
  } = useEvents();

  useEffect(() => {

    if (!focusedCountry) return;

    const event =
      filteredEvents.find(
        e => e.country === focusedCountry
      );

    if (!event) return;

    map.flyTo(
      event.position,
      5,
      {
        duration:2.5
      }
    );

  }, [
    focusedCountry,
    filteredEvents,
    map,
  ]);

  return null;

}

/* ----------------------------- */

function WorldMap() {

  const {
    filteredEvents,
  } = useEvents();

  return (

    <div className="world-map-wrapper">

      <MapContainer
        center={[20,0]}
        zoom={2}
        minZoom={2}
        scrollWheelZoom={true}
        className="world-map"
      >

        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <MapController/>

        {

          filteredEvents.map(event=>(

            <EventMarker
              key={event.id}
              event={event}
            />

          ))

        }

        <FlightLayer/>

      </MapContainer>

    </div>

  );

}

export default WorldMap;