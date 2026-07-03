import "./GlobalAnalytics.css";

function GlobalAnalytics() {

  const threatData = [
    { name: "Military", value: 42, color: "#FF5C5C" },
    { name: "Cyber", value: 24, color: "#00C2FF" },
    { name: "Weather", value: 18, color: "#FFD43B" },
    { name: "Airspace", value: 16, color: "#35D07F" },
  ];

  return (
    <div className="analytics-card">

      <div className="analytics-header">

        <h2>🌍 Global Intelligence Analytics</h2>

        <span>LIVE</span>

      </div>

      <div className="analytics-grid">

        {/* Left */}

        <div>

          <h3>Threat Distribution</h3>

          {threatData.map((item) => (

            <div
              className="bar-row"
              key={item.name}
            >

              <div className="bar-title">

                {item.name}

              </div>

              <div className="bar">

                <div
                  className="fill"
                  style={{
                    width: `${item.value}%`,
                    background: item.color,
                  }}
                />

              </div>

              <strong>

                {item.value}%

              </strong>

            </div>

          ))}

        </div>

        {/* Right */}

        <div>

          <h3>AI Prediction</h3>

          <div className="prediction">

            <p>
              📈 Risk Trend
              <strong> Increasing</strong>
            </p>

            <p>
              🎯 Next Hotspot
              <strong> Turkey</strong>
            </p>

            <p>
              🤖 AI Confidence
              <strong> 97%</strong>
            </p>

            <p>
              ⏱ ETA
              <strong> 02h 15m</strong>
            </p>

          </div>

        </div>

      </div>

      <div className="analytics-footer">

        <div>

          🛰 Satellite

          <span>ONLINE</span>

        </div>

        <div>

          🧠 AI Engine

          <span>ACTIVE</span>

        </div>

        <div>

          ✈ Flights

          <span>287</span>

        </div>

        <div>

          🚨 Alerts

          <span>9</span>

        </div>

      </div>

    </div>
  );

}

export default GlobalAnalytics;