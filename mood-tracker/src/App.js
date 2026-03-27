import React, { useState } from "react";
import "./App.css";

function App() {
  const [mood, setMood] = useState("😊 Happy");

  const moods = {
    "😊 Happy": "#ffe066",
    "😢 Sad": "#74c0fc",
    "😡 Angry": "#ff6b6b",
    "🤩 Excited": "#b197fc",
    "😌 Calm": "#a5d8ff",
    "😴 Sleepy": "#dee2e6",
    "😎 Cool": "#63e6be",
    "🥳 Party": "#f783ac",
    "😰 Anxious": "#ffd8a8",
    "😇 Blessed": "#fff3bf",
    "🤔 Confused": "#ced4da",
    "😍 Loved": "#faa2c1",
    "😤 Frustrated": "#ff8787",
    "😋 Hungry": "#ffd43b",
    "😔 Lonely": "#adb5bd",
  };

  return (
    <div
      className="container"
      style={{ backgroundColor: moods[mood] }}
    >
      <div className="card">
        <h1>Mood Tracker</h1>
        <h2>{mood}</h2>

        <div className="buttons">
          {Object.keys(moods).map((m, index) => (
            <button key={index} onClick={() => setMood(m)}>
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;