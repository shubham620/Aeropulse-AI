import "./LiveFeed.css";
import { useEvents } from "../../context/EventContext";
import { useSearch } from "../../context/SearchContext";

function LiveFeed() {

  const {
  filteredEvents,
  selectedEvent,
  setSelectedEvent,
  setFocusedCountry,
} = useEvents();


const { setSearchText } = useSearch();

  return (

    <div className="feed-card">

      <div className="feed-header">

        <h2>🛰 Live Intelligence Feed</h2>

        <span>LIVE</span>

      </div>

      <div className="feed-list">

        {filteredEvents.map((event) => (

          <div
            key={event.id}
            className={`feed-item ${
              selectedEvent?.id === event.id
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedEvent(event)
            }
          >

            <div className="feed-top">

              <div
                className="feed-risk-dot"
                style={{
                  background:event.color
                }}
              />

              <h3>

                {event.title}

              </h3>

              <span
                className={`risk-badge ${event.risk.toLowerCase()}`}
              >

                {event.risk}

              </span>

            </div>

            <p className="feed-country">

              📍 {event.country}

            </p>

            <p className="feed-description">

              {event.description}

            </p>

            <div className="feed-footer">

              <span>

                🕒 {event.time || "LIVE"}

              </span>

              <button
  onClick={(e) => {
    e.stopPropagation();

    setSelectedEvent(event);

    setFocusedCountry(event.country);

    setSearchText(event.country);
  }}
>
  View on Map →
</button>
            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default LiveFeed;