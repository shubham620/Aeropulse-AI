import "./WorldMapCard.css";

import WorldMap from "../map/WorldMap";
import AirspaceStatus from "./AirspaceStatus";

function WorldMapCard() {
  return (
    <div className="map-card">

      <div className="map-header">

        <h2>🌍 Global Airspace Intelligence</h2>

        <span className="live">LIVE</span>

      </div>

      <div className="map-body">

        <WorldMap />

      </div>

      <div className="airspace-panel">

    <AirspaceStatus/>

</div>

    </div>
  );
}

export default WorldMapCard;