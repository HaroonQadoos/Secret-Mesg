import { useEffect, useRef, useState } from "react";
import "./App.css";
import { loveQuotes, noMessages, recipientName, yesMessages } from "./data";

const randomInRange = (min, max) => {
  if (max <= min) return min;
  return Math.floor(min + Math.random() * (max - min + 1));
};

function App() {
  const stageRef = useRef(null);
  const noButtonRef = useRef(null);
  const yesButtonRef = useRef(null);
  const [noIndex, setNoIndex] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const [yesLine, setYesLine] = useState(loveQuotes[0]);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const moveNoButton = () => {
    if (!stageRef.current || !noButtonRef.current) return;
    const stage = stageRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();
    const padding = 12;
    const maxX = Math.max(padding, stage.width - button.width - padding);
    const maxY = Math.max(padding, stage.height - button.height - padding);
    const nextX = randomInRange(padding, maxX);
    const nextY = randomInRange(padding, maxY);
    setNoPos({ x: nextX, y: nextY });
  };

  useEffect(() => {
    const setInitialPosition = () => {
      if (!stageRef.current || !noButtonRef.current || !yesButtonRef.current) {
        return;
      }
      const stage = stageRef.current.getBoundingClientRect();
      const button = noButtonRef.current.getBoundingClientRect();
      const yesButton = yesButtonRef.current.getBoundingClientRect();
      const shiftX = Math.round(stage.width * 0.18);
      const initialX = Math.round(
        yesButton.left -
          stage.left +
          yesButton.width / 2 -
          shiftX -
          button.width / 2,
      );
      const initialY = Math.round(
        yesButton.top - stage.top + yesButton.height / 2 - button.height / 2,
      );
      setNoPos({ x: initialX, y: initialY });
    };

    setInitialPosition();
    window.addEventListener("resize", setInitialPosition);
    return () => window.removeEventListener("resize", setInitialPosition);
  }, []);

  const handleNoHover = () => {
    setNoIndex((index) => (index + 1) % noMessages.length);
    moveNoButton();
  };

  const handleYesClick = () => {
    if (isCelebrating) return;
    const nextLine = loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
    setYesLine(nextLine);
    setIsCelebrating(true);
    window.setTimeout(() => {
      setAccepted(true);
      setIsCelebrating(false);
    }, 450);
  };

  if (accepted) {
    return (
      <div className="app">
        <div className="glow" aria-hidden="true" />
        <div className="petals" aria-hidden="true" />
        <main className="card success">
          <p className="eyebrow">You said yes</p>
          <p className="congrats">
            Congratulations, <span className="name">{recipientName}</span>!
          </p>
          <h1 className="title">Happy Valentine&apos;s Day</h1>
          <p className="love-line">{yesLine}</p>
          <button className="btn yes" onClick={() => setAccepted(false)}>
            Back
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="glow" aria-hidden="true" />
      <div className="petals" aria-hidden="true" />
      <main className="card">
        <p className="eyebrow">A little question, a lot of heart</p>
        <h1 className="title">Will you be my valentine?</h1>
        <p className="subtitle">
          I brought confetti, courage, and a tiny bit of chaos.
        </p>
        <button
          className={`btn yes inline${isCelebrating ? " burst" : ""}`}
          onClick={handleYesClick}
          ref={yesButtonRef}
        >
          Yes
        </button>
      </main>
      <div className="no-stage" ref={stageRef} aria-hidden="true">
        <button
          className="btn no"
          ref={noButtonRef}
          onMouseEnter={handleNoHover}
          style={{ left: `${noPos.x}px`, top: `${noPos.y}px` }}
        >
          {noMessages[noIndex]}
        </button>
      </div>
    </div>
  );
}

export default App;
