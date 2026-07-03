import { useEffect } from "react";

import { useDemo } from "../../context/DemoContext";

function MissionDemoEngine(){

const{

demoRunning,

currentStep,

setCurrentStep,

setMessage,

finishDemo

}=useDemo();

const messages=[

"Scanning Global Airspace...",

"Military activity detected over Turkey.",

"Weather hazard detected in Australia.",

"Critical airspace closure in Egypt.",

"GPS interference detected in Germany.",

"Mission Completed."

];

useEffect(()=>{

if(!demoRunning) return;

setMessage(messages[currentStep]);

if(currentStep>=messages.length-1){

setTimeout(()=>{

finishDemo();

},3000);

return;

}

const timer=setTimeout(()=>{

setCurrentStep(prev=>prev+1);

},5000);

return()=>clearTimeout(timer);

},[demoRunning,currentStep]);

return null;

}

export default MissionDemoEngine;