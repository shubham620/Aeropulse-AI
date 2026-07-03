import {
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";

import "./EventMarker.css";

import { useEvents } from "../../context/EventContext";
import { useSearch } from "../../context/SearchContext";

function EventMarker({ event }) {

  const {
    selectedEvent,
    setSelectedEvent,
    setFocusedCountry,
  } = useEvents();

  const { setSearchText } = useSearch();

  const active =
    selectedEvent?.id === event.id;

  const icon = L.divIcon({

    className: "",

    html: `
      <div class="beacon-marker ${active ? "active-marker" : ""}"
      style="color:${event.color}">

        <div class="beacon-ring"></div>

        <div class="beacon-core"
        style="background:${event.color}">
        </div>

      </div>
    `,

    iconSize: [42,42],

    iconAnchor: [21,21],

  });

  return (

    <Marker

      position={event.position}

      icon={icon}

      eventHandlers={{

        click: () => {

          setSelectedEvent(event);

          setFocusedCountry(
            event.country
          );

          setSearchText(
            event.country
          );

        }

      }}

    >

      <Popup>

        <div
          style={{
            minWidth:"260px",
            fontFamily:"Inter"
          }}
        >

          <h2
            style={{
              marginBottom:"8px"
            }}
          >
            {event.title}
          </h2>

          <p>

            🌍 <strong>

            {event.country}

            </strong>

          </p>

          <p>

            🚨 Risk :

            <strong>

            {" "}

            {event.risk}

            </strong>

          </p>

          <p>

            {event.description}

          </p>

          <hr/>

          <p>

            🤖 AI Confidence

            <strong>

            {" "}96%

            </strong>

          </p>

          <p>

            ✈ Recommendation

          </p>

          <small>

            {

              event.risk==="CRITICAL"

              ?

              "Avoid affected airspace immediately."

              :

              event.risk==="HIGH"

              ?

              "Plan alternate routing."

              :

              event.risk==="MEDIUM"

              ?

              "Monitor continuously."

              :

              "Normal Operations."

            }

          </small>

        </div>

      </Popup>

    </Marker>

  );

}

export default EventMarker;