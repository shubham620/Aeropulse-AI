import "./AlertCenter.css";
import { useNotifications } from "../../context/NotificationContext";
import { useEffect, useState } from "react";

function AlertCenter() {
  const { notifications } = useNotifications();

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!notifications.length) return;

    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, [notifications]);

  if (!notifications.length || !visible) return null;

  const latest = notifications[0];

  return (
    <div className="alert-toast">

      <div className="alert-header">

        <div className="alert-title">
          🚨 NEW ALERT
        </div>

        <button
          className="close-btn"
          onClick={() => setVisible(false)}
        >
          ✕
        </button>

      </div>

      <h3>{latest.title}</h3>

      <p>{latest.country}</p>

      <strong>{latest.risk}</strong>

      <div className="alert-progress"></div>

    </div>
  );
}

export default AlertCenter;