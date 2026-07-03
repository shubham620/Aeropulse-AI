import "./BootScreen.css";
import logo from "../../assets/logo.png";
import space from "../../assets/images/space-bg.jpg";

import { useEffect, useState } from "react";

const steps = [
  "Connecting Satellite Network...",
  "Loading ADS-B Flight Feed...",
  "Synchronizing Global Airspace...",
  "Initializing AI Threat Engine...",
  "Mission Control Ready",
];

function BootScreen() {

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentStep(prev => {

        if (prev >= steps.length - 1) {

          clearInterval(interval);

          return prev;

        }

        return prev + 1;

      });

    }, 550);

    return () => clearInterval(interval);

  }, []);

  return (

    <div
      className="boot-screen"
      style={{
        backgroundImage: `linear-gradient(
          rgba(4,12,24,.45),
          rgba(4,12,24,.60)
        ), url(${space})`,
      }}
    >

      <div className="boot-content">

        <img
          src={logo}
          className="boot-logo"
          alt="logo"
        />

        <h1>AEROPULSE AI</h1>

        <h3>
          Global Airspace Intelligence Platform
        </h3>

        <div className="loader">

          <div className="loader-fill"></div>

        </div>

        <div className="terminal">

          {steps.map((item,index)=>(

            <div
              key={index}
              className={
                index<=currentStep
                ? "visible"
                : ""
              }
            >

              ✓ {item}

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default BootScreen;