import React, { useState } from "react";
import Die from "./die";
import "./Rolldice.css";

function Rolldice() {
  const array = ["one", "two", "three", "four", "five", "six"];
  const [dieFace, setdieFace] = useState("one");
  const [dieFace2, setdieFace2] = useState("three");
  const [rolled, setrolled] = useState(false);

  const roll = () => {
    setrolled(true);
    setTimeout(() => {
      const a = array[Math.floor(Math.random() * array.length)];
      setdieFace(a);
      const b = array[Math.floor(Math.random() * array.length)];
      setdieFace2(b);
      setrolled(false);
    }, 1000);
  };

  return (
    <div className="RollDice">
      <div className="RollDice-container">
        <Die face={dieFace} rolling={rolled}></Die>
        <Die face={dieFace2} rolling={rolled}></Die>
      </div>
      <button
        className={rolled ? "rolling" : "idle"}
        onClick={roll}
        disabled={rolled}
      >
        {rolled ? "Rolling" : "Click to RollDice"}
      </button>
    </div>
  );
}

export default Rolldice;
