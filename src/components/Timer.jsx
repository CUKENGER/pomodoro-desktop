import React, { useState, useEffect } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(1500); // 25 минут
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div>
      <h2>
        {minutes}:{secs.toString().padStart(2, "0")}
      </h2>
      <button onClick={() => setRunning(!running)}>
        {running ? "Pause" : "Start"}
      </button>
      <button onClick={() => setSeconds(1500)}>Reset</button>
    </div>
  );
}
