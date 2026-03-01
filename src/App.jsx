import React, { useState, useEffect } from "react";
import Settings from "./components/Settings/Settings.jsx";

const { ipcRenderer } = window.require("electron");

export default function App() {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);
  const [profile, setProfile] = useState({ name: "Work", time: 1500 });

  useEffect(() => {
    const minutes = Math.floor(seconds / 60);
    const sec = seconds % 60;

    const time =
      String(minutes).padStart(2, "0") + ":" + String(sec).padStart(2, "0");

    ipcRenderer.send("tray-time", time);
  }, [seconds]);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          new Notification("Pomodoro finished");
          return 0;
        }

        return s - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  const minutes = Math.floor(seconds / 60);
  const sec = seconds % 60;

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        backgroundColor: "#1e1e2f", // тёмный фон Obsidian-like
        color: "#ffffff",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Шапка */}
      <header
        style={{
          width: "100%",
          padding: "20px 0",
          borderBottom: "1px solid #444",
          fontSize: "24px",
          fontWeight: "bold",
          textAlign: "center",
          background: "linear-gradient(90deg, #4a00e0, #8e2de2)",
          color: "#fff",
        }}
      >
        Pomodoro Timer
      </header>

      {/* Таймер */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "80px", margin: "20px 0" }}>
          {String(minutes).padStart(2, "0")}:{String(sec).padStart(2, "0")}
        </h1>

        {/* Кнопки */}
        <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
          <button
            onClick={() => setRunning(true)}
            style={{
              padding: "10px 25px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#8e2de2",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Start
          </button>

          <button
            onClick={() => setRunning(false)}
            style={{
              padding: "10px 25px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#4a00e0",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Pause
          </button>

          <button
            onClick={() => {
              setSeconds(1500);
              setRunning(false);
            }}
            style={{
              padding: "10px 25px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#333",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>
        <Settings
          profile={profile}
          setProfile={setProfile}
          setSeconds={setSeconds}
        />
      </main>
    </div>
  );
}
