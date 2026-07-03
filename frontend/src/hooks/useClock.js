import { useEffect, useState } from "react";

function useClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return {
    time: time.toLocaleTimeString("en-GB", {
      timeZone: "UTC",
    }),
    date: time.toLocaleDateString("en-GB", {
      timeZone: "UTC",
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
  };
}

export default useClock;