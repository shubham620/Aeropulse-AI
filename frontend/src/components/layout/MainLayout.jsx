import "./MainLayout.css";

import Sidebar from "./Sidebar";
import MissionHeader from "../header/MissionHeader";
function MainLayout({ children }) {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main-area">

        <MissionHeader />

        <main className="content">

          {children}

        </main>

      </div>

    </div>
  );
}

export default MainLayout;