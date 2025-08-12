import React, { useState, useEffect } from "react";
import aeah from "./assets/aeah.jpeg";

export default function App() {
  const [position, setPosition] = useState({ top: "50%", left: "50%" });
  const [moveCount, setMoveCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [buttonLabel, setButtonLabel] = useState("Click me if you can 😏");

  const handleMouseEnter = () => {
    if (moveCount < 5) {
      const randomTop = Math.random() * 80 + "%";
      const randomLeft = Math.random() * 80 + "%";
      setPosition({ top: randomTop, left: randomLeft });
      setMoveCount((prev) => prev + 1);

      if (moveCount + 1 === 5) {
        setButtonLabel("Eto na talaga haha click mo na");
      }
    }
  };

  const handleClick = () => {
    setShowMessage(true);
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #d9a7ff, #ffffff)",
        position: "relative",
      }}
    >
      {!showMessage && (
        <button
          onMouseEnter={handleMouseEnter}
          onClick={handleClick}
          style={{
            position: "absolute",
            top: position.top,
            left: position.left,
            transform: "translate(-50%, -50%)",
            padding: "12px 20px",
            fontSize: "18px",
            background: "linear-gradient(45deg, #8e44ad, #c39bd3)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "top 0.3s ease, left 0.3s ease",
          }}
        >
          {buttonLabel}
        </button>
      )}

      {showMessage && (
        <>
          <div
            style={{
              textAlign: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            <img
              src={aeah}
              alt="aeah"
              style={{
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "5px solid purple",
              }}
            />
            <h1
              style={{
                marginTop: "20px",
                fontSize: "28px",
                fontWeight: "bold",
                background: "linear-gradient(45deg, #4b0082, #8e44ad)",
                WebkitBackgroundClip: "text",
                color: "transparent",
                letterSpacing: '1px'
              }}
            >
              Please rest well and recover fast. Get well soon! 💜
            </h1>
          </div>

          {Array.from({ length: 60 }).map((_, index) => (
            <span
              key={index}
              style={{
                position: "absolute",
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`,
                color: "purple",
                animation: `float-${index} ${Math.random() * 5 + 3}s linear infinite`,
              }}
            >
              💜
            </span>
          ))}

          <style>
            {Array.from({ length: 60 })
              .map(
                (_, index) => `
                @keyframes float-${index} {
                  0% { transform: translate(0, 0); }
                  25% { transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px); }
                  50% { transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px); }
                  75% { transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px); }
                  100% { transform: translate(0, 0); }
                }
              `
              )
              .join("\n")}
          </style>
        </>
      )}
    </div>
  );
}
