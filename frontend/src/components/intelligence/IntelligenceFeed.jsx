import "./IntelligenceFeed.css";
import intelligenceFeed from "../../data/intelligenceFeed";

function IntelligenceFeed() {
  return (
    <div className="intel-card">

      <div className="intel-header">

        <h2>📡 Aerospace Intelligence Feed</h2>

        <div className="intel-live">
          ● LIVE
        </div>

      </div>

      <div className="intel-grid">

        {intelligenceFeed.slice(0,3).map((item) => (

          <div
            className="intel-item"
            key={item.id}
          >

            <div className="intel-top">

              <div
                className="intel-icon"
                style={{
                  borderColor: item.color,
                }}
              >
                {item.icon}
              </div>

              <div>

                <h3>{item.title}</h3>

                <span>{item.source}</span>

              </div>

            </div>

            <p>

              {item.description}

            </p>

            <div className="intel-footer">

              <span>{item.time}</span>

              <strong
                style={{
                  color: item.color,
                }}
              >
                {item.impact}
              </strong>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default IntelligenceFeed;