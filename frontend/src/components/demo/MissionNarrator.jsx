import "./MissionNarrator.css";

import TypeWriter from "./TypeWriter";

import { useDemo } from "../../context/DemoContext";

function MissionNarrator(){

const{

message,

demoRunning

}=useDemo();

if(!demoRunning)

return null;

return(

<div className="mission-narrator">

<h3>

MISSION NARRATOR

</h3>

<div className="terminal">

<TypeWriter

text={message}

/>

</div>

</div>

);

}

export default MissionNarrator;