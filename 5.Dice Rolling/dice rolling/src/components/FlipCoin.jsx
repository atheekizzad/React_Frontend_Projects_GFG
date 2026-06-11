import React, { useState } from "react";
import Coin from "./Coin";
import "./FlipCoin.css";
function FlipCoin() {
  const array = ["one", "two"];
  const [side, setSide] = useState("one");
  const [side2, setSide2] = useState("two");
  const [toss, setToss] = useState(false);

  const flip = () => {
    setToss(true);
    setTimeout(() => {
      const a = array[Math.floor(Math.random() * array.length)];
      setSide(a);
      const b = array[Math.floor(Math.random() * array.length)];
      setSide2(b);
      setToss(false);
    }, 1000);
  };
  return (
    <div className="flip-container">
      <div className="new">
        <Coin face={side} rotate={toss}></Coin>
        <Coin face={side2} rotate={toss}></Coin>
      </div>
      <button
        onClick={flip}
        className={`flip-button ${toss ? "tossing" : "idle"}`}
        disabled={toss}
      >
        {toss ? "tossing" : "Click to toss"}
      </button>
    </div>
  );
}

export default FlipCoin;
