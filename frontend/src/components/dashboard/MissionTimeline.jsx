import "./MissionTimeline.css";

import { useEvents } from "../../context/EventContext";

function MissionTimeline() {

  const { events } = useEvents();

  return (

    <div className="timeline-card">

      <div className="timeline-title">

        <h2>📜 Mission Timeline</h2>

        <span>LIVE</span>

      </div>

      <div className="timeline-list">

        {events.slice(0,5).map((event)=>(

          <div
            key={event.id}
            className="timeline-item"
          >

            <div
              className="timeline-dot"
              style={{
                background:event.color
              }}
            />

            <div className="timeline-content">

              <h4>

                {event.title}

              </h4>

              <p>

                {event.country}

              </p>

              <span className="timeline-time">

                {event.time}

              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default MissionTimeline;