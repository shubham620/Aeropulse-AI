import "./SplashScreen.css";

import bgImage from "../../assets/images/space-bg.jpg";

function SplashScreen() {
  return (
    <div
      className="splash-screen"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="overlay"></div>

      <div className="content">

        <div className="logo">✈</div>

        <h1>AEROPULSE AI</h1>

        <p>Mission Control</p>

        <div className="loader">
          <div className="progress"></div>
        </div>

        <span>Initializing Aerospace Intelligence...</span>

      </div>
    </div>
  );
}

export default SplashScreen;