import "./AIEngineCard.css";

import { useEvents } from "../../context/EventContext";
import { generatePrediction } from "../../services/aiPrediction";

function AIEngineCard() {

  const { events } = useEvents();

  const prediction = generatePrediction(events);

  return (

    <div className="prediction-card">

      <div className="prediction-header">

        🧠 Strategic AI Assessment

      </div>

      <div className="prediction-body">

        <h2>

          {prediction.title}

        </h2>

        {/* Statistics */}

        <div className="prediction-grid">

          <div>

            <span>Probability</span>

            <strong>{prediction.probability}%</strong>

          </div>

          <div>

            <span>Confidence</span>

            <strong>{prediction.confidence}%</strong>

          </div>

        </div>

        {/* ETA */}

        <div className="prediction-section">

          <h4>Estimated Window</h4>

          <p>{prediction.eta}</p>

        </div>

        {/* AI Reasoning */}

        <div className="prediction-section">

          <h4>AI Reasoning</h4>

          <ul>

            {prediction.reasoning.map((item, index) => (

              <li key={index}>

                {item}

              </li>

            ))}

          </ul>

        </div>

        {/* Recommendation */}

        <div className="prediction-section">

          <h4>Recommendation</h4>

          <p>{prediction.recommendation}</p>

        </div>

      </div>

    </div>

  );

}

export default AIEngineCard;