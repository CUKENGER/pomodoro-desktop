import React, { useState } from "react";
import "./Settings.css";

export default function Settings({ profile, setProfile, setSeconds }) {
  const [timeInput, setTimeInput] = useState(profile.time / 60);

  const applyProfile = () => {
    const seconds = parseInt(timeInput) * 60;
    setProfile({ name: profile.name, time: seconds });
    setSeconds(seconds);
  };

  return (
    <div className="settings-container">
      <h3>Set Pomodoro Time (minutes)</h3>
      <div className="input-container">
        <input
          type="number"
          value={timeInput}
          onChange={(e) => setTimeInput(e.target.value)}
        />
        <button onClick={applyProfile}>Apply</button>
      </div>
    </div>
  );
}
