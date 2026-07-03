import { useEffect, useState } from "react";

function TypeWriter({
  text,
  speed = 30,
  onComplete,
}) {

  const [display, setDisplay] = useState("");

  useEffect(() => {

    setDisplay("");

    let index = 0;

    const timer = setInterval(() => {

      if (index >= text.length) {

        clearInterval(timer);

        onComplete?.();

        return;

      }

      setDisplay(text.slice(0, index + 1));

      index++;

    }, speed);

    return () => clearInterval(timer);

  }, [text, speed, onComplete]);

  return <span>{display}</span>;

}

export default TypeWriter;