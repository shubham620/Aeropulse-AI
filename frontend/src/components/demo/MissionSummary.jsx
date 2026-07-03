import "./MissionSummary.css";

import { useDemo } from "../../context/DemoContext";

function MissionSummary(){

const{

showSummary,

closeSummary,

restartDemo

}=useDemo();

if(!showSummary) return null;

return(

<div className="summary-overlay">

<div className="summary-card">

<h1>MISSION COMPLETED</h1>

<h3>Simulation Finished Successfully</h3>

<div className="stats">

<div>

<h2>4</h2>

<p>Events Processed</p>

</div>

<div>

<h2>128</h2>

<p>Flights Protected</p>

</div>

<div>

<h2>4</h2>

<p>Countries Covered</p>

</div>

<div>

<h2>98%</h2>

<p>AI Confidence</p>

</div>

</div>

<div className="summary-buttons">

<button onClick={restartDemo}>

▶ Run Again

</button>

<button onClick={closeSummary}>

Close

</button>

</div>

</div>

</div>

);

}

export default MissionSummary;