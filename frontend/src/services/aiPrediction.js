export function generatePrediction(events) {
  const critical = events.filter(
    (e) => e.risk === "CRITICAL"
  ).length;

  const high = events.filter(
    (e) => e.risk === "HIGH"
  ).length;

  const weather = events.filter(
    (e) => e.title.toLowerCase().includes("weather")
  ).length;

  const military = events.filter(
    (e) => e.title.toLowerCase().includes("military")
  ).length;

  const cyber = events.filter(
    (e) => e.title.toLowerCase().includes("cyber")
  ).length;

  // Highest priority
  if (critical >= 1 || military >= 2) {
    return {
      title: "Airspace Closure Expected",
      probability: 92,
      confidence: 96,
      eta: "30 - 45 min",
      recommendation: "Reroute commercial flights immediately.",
      reasoning: [
        "Multiple military activities detected",
        "Critical airspace restrictions observed",
        "Conflict escalation pattern recognized",
      ],
    };
  }

  if (weather >= 2) {
    return {
      title: "Severe Weather Diversion",
      probability: 87,
      confidence: 91,
      eta: "45 - 60 min",
      recommendation: "Prepare alternate flight corridors.",
      reasoning: [
        "Weather systems expanding",
        "Storm activity increasing",
        "Historical disruption pattern matched",
      ],
    };
  }

  if (cyber >= 1) {
    return {
      title: "Navigation System Interference",
      probability: 81,
      confidence: 90,
      eta: "20 - 30 min",
      recommendation: "Increase GPS monitoring.",
      reasoning: [
        "Cyber signals detected",
        "Possible GPS spoofing",
        "Communication anomalies",
      ],
    };
  }

  return {
    title: "Stable Airspace",
    probability: 98,
    confidence: 99,
    eta: "No immediate threat",
    recommendation: "Continue routine monitoring.",
    reasoning: [
      "No major escalation detected",
      "Traffic remains stable",
      "Weather conditions acceptable",
    ],
  };
}