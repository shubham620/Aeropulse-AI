import { useEffect, useState } from "react";

import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";

import AlertCenter from "./components/alerts/AlertCenter";
import NotificationDrawer from "./components/notifications/NotificationDrawer";

import BootScreen from "./components/loading/BootScreen";

import MissionNarrator from "./components/demo/MissionNarrator";
import MissionDemoEngine from "./components/demo/MissionDemoEngine";
import MissionSummary from "./components/demo/MissionSummary";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {

      setLoading(false);

    }, 3200);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {

    return <BootScreen />;

  }

  return (

    <>

      {/* Global Components */}

      <MissionDemoEngine />

      <MissionSummary />

      <MainLayout>

        <AlertCenter />

        <NotificationDrawer />

        <MissionNarrator />

        <Dashboard />

      </MainLayout>

    </>

  );

}

export default App;