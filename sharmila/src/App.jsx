import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [opened, setOpened] = useState(false);
  const [displayText, setDisplayText] = useState("");

  const message =
    "May your day be filled with happiness, success, love, and beautiful memories. Wishing you endless joy and prosperity! ❤️";

  useEffect(() => {
    if (opened) {
      let index = 0;

      const interval = setInterval(() => {
        setDisplayText(message.substring(0, index + 1));
        index++;

        if (index === message.length) {
          clearInterval(interval);
        }
      }, 50);

      return () => clearInterval(interval);
    }
  }, [opened]);

  useEffect(() => {
    const container = document.getElementById("floating-hearts");

    const interval = setInterval(() => {
      const heart = document.createElement("span");

      heart.innerHTML = "❤️";
      heart.className = "floating-heart";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.fontSize = 20 + Math.random() * 30 + "px";
      heart.style.animationDuration = 5 + Math.random() * 5 + "s";

      container?.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 10000);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  const createConfetti = () => {
    for (let i = 0; i < 120; i++) {
      const confetti = document.createElement("div");

      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.backgroundColor = `hsl(${
        Math.random() * 360
      },100%,50%)`;

      confetti.style.animationDuration =
        Math.random() * 3 + 2 + "s";

      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.remove();
      }, 5000);
    }
  };

  const openCard = () => {
    setOpened(true);
    createConfetti();
  };

  return (
    <div className="app">
      <div id="floating-hearts"></div>

      {!opened && (
        <div className="heart-wrapper" onClick={openCard}>
          <div className="heart"></div>
          <p className="click-text">
            Click My Heart ❤️
          </p>
        </div>
      )}

      <div className={`card ${opened ? "show" : ""}`}>
        <h1>💖 Happy Birthday Sharmila! 💖</h1>

        <p className="message">{displayText}</p>

        <div className="footer">
          With Love ❤️
        </div>
      </div>
    </div>
  );
}

export default App;