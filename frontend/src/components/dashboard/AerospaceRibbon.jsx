import "./AerospaceRibbon.css";

const alerts = [
  {
    source: "NASA",
    title: "Solar Storm Watch",
    status: "HIGH",
    color: "#ff9f43",
  },
  {
    source: "ICAO",
    title: "Turkey NOTAM Updated",
    status: "CRITICAL",
    color: "#ff5c5c",
  },
  {
    source: "ADS-B",
    title: "Heavy Traffic Over Europe",
    status: "LIVE",
    color: "#00C2FF",
  },
  {
    source: "AI Engine",
    title: "47 Flights Need Monitoring",
    status: "ACTIVE",
    color: "#35D07F",
  },
];

function AerospaceRibbon() {

  return (

    <div className="ribbon-card">

      <div className="ribbon-header">

        <h2>📡 Global Aerospace Intelligence</h2>

        <div className="live-pill">

          ● LIVE

        </div>

      </div>

      <div className="ribbon-alerts">

        {alerts.map((item)=>(

          <div
            key={item.source}
            className="alert-box"
          >

            <small>{item.source}</small>

            <h3>{item.title}</h3>

            <strong
              style={{
                color:item.color
              }}
            >
              {item.status}
            </strong>

          </div>

        ))}

      </div>

      <div className="system-strip">

        <span>🛰 Satellite : ONLINE</span>

        <span>📡 ADS-B : CONNECTED</span>

        <span>🌦 Weather : LIVE</span>

        <span>🤖 AI : ACTIVE</span>

        <span>✈ ICAO Feed : CONNECTED</span>

      </div>

    </div>

  );

}

export default AerospaceRibbon;