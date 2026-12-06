import React, { useState } from "react";
import "./AmericanPronunciation.css";

export default function Pronunciation(props) {
  const [availableSound, setAvailableSound] = useState(null);

  let word = props.pronunciation;
  let audioUrl = `https://ssl.gstatic.com/dictionary/static/sounds/oxford/${word}--_us_1.mp3`;

  function playSound() {
    let audio = new Audio(audioUrl);
    audio.play();
  }

  function handleSuccess() {
    setAvailableSound(audioUrl);
  }

  function handleError() {
    setAvailableSound(null);
  }

  function displayIcon() {
    if (availableSound === audioUrl) {
      return (
        <div className="pronunciation-label">
          <span className="material-symbols-outlined" onClick={playSound}>
            volume_up
          </span>
          <span>US</span>
        </div>
      );
    } else {
      return null;
    }
  }

  return (
    <div className="Pronunciation">
      <audio
        key={audioUrl}
        src={audioUrl}
        preload="auto"
        onCanPlay={handleSuccess}
        onError={handleError}
      />

      {displayIcon()}
    </div>
  );
}
