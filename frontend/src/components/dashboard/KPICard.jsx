import "./KPICard.css";
import { useEffect, useState } from "react";

function KPICard({ icon, title, value, change }) {

  const numericValue =
    parseInt(String(value).replace("%", "")) || 0;

  const hasPercent =
    String(value).includes("%");

  const [displayValue, setDisplayValue] =
    useState(0);

  useEffect(() => {

    let start = 0;

    const duration = 1200;

    const increment =
      numericValue / (duration / 20);

    const timer = setInterval(() => {

      start += increment;

      if (start >= numericValue) {

        start = numericValue;

        clearInterval(timer);

      }

      setDisplayValue(Math.floor(start));

    },20);

    return () => clearInterval(timer);

  }, [numericValue]);

  return (

    <div className="kpi-card">

      <div className="kpi-header">

        <div className="kpi-icon">

          {icon}

        </div>

        <span className="kpi-change">

          {change}

        </span>

      </div>

      <div className="kpi-content">

        <h2>

          {displayValue}

          {hasPercent && "%"}

        </h2>

        <p>

          {title}

        </p>

      </div>

    </div>

  );

}

export default KPICard;