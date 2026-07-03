import "./LiveTicker.css";

import ticker from "../../data/liveTicker";

import { useEffect, useState } from "react";

function LiveTicker() {

  const [messages, setMessages] = useState(ticker);

  useEffect(() => {

    const interval = setInterval(() => {

      setMessages((prev) => {

        const copy = [...prev];

        const first = copy.shift();

        copy.push(first);

        return copy;

      });

    }, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="ticker-wrapper">

      <div className="ticker-header">

        <span className="live-dot"></span>

        LIVE AEROSPACE INTELLIGENCE

      </div>

      <div className="ticker">

        <div className="ticker-track">

          {messages.concat(messages).map((item, index) => (

            <span
              key={index}
              className="ticker-item"
            >

              {item}

            </span>

          ))}

        </div>

      </div>

    </div>

  );

}

export default LiveTicker;