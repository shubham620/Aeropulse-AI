import {
  createContext,
  useContext,
  useState,
} from "react";

const DemoContext = createContext();

export function DemoProvider({ children }) {

  const [demoRunning, setDemoRunning] = useState(false);

  const [currentStep, setCurrentStep] = useState(0);

  const [message, setMessage] = useState("");

  const [showSummary, setShowSummary] = useState(false);

  const [missionTime, setMissionTime] = useState(0);

  // ===============================
  // START DEMO
  // ===============================

  const startDemo = () => {

    setDemoRunning(true);

    setCurrentStep(0);

    setMissionTime(0);

    setShowSummary(false);

    setMessage("Initializing Mission Simulation...");

  };

  // ===============================
  // STOP DEMO
  // ===============================

  const stopDemo = () => {

    setDemoRunning(false);

    setCurrentStep(0);

    setMissionTime(0);

    setMessage("");

  };

  // ===============================
  // FINISH DEMO
  // ===============================

  const finishDemo = () => {

    setDemoRunning(false);

    setShowSummary(true);

    setMessage("Mission Completed Successfully.");

  };

  // ===============================
  // CLOSE SUMMARY
  // ===============================

  const closeSummary = () => {

    setShowSummary(false);

  };

  // ===============================
  // RESTART DEMO
  // ===============================

  const restartDemo = () => {

    setShowSummary(false);

    startDemo();

  };

  return (

    <DemoContext.Provider

      value={{

        demoRunning,

        startDemo,

        stopDemo,

        currentStep,

        setCurrentStep,

        message,

        setMessage,

        showSummary,

        finishDemo,

        closeSummary,

        restartDemo,

        missionTime,

        setMissionTime,

      }}

    >

      {children}

    </DemoContext.Provider>

  );

}

export const useDemo = () => useContext(DemoContext);