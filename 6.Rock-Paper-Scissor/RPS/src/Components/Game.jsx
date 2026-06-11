import React, { useState } from "react";
import "./Game.css";
function Game(props) {
  const [Click, setClick] = useState("");
  const [Gen, setGen] = useState("");
  const [YourScore, setYourScore] = useState(0);
  const [ComputerScore, setComputerScore] = useState(0);

  const array = ["Rock", "Paper", "Scissor"];

  const winner = (player, computer) => {
    if (player === computer) {
      return "draw";
    }
    if (
      (player === "Rock" && computer === "Scissor") ||
      (player === "Paper" && computer === "Rock") ||
      (player === "Scissor" && computer === "Paper")
    ) {
      return player;
    } else {
      return computer;
    }
  };
  const handleClick = (choice) => {
    setClick(choice);
    const random = array[Math.floor(Math.random() * array.length)];
    setGen(random);

    const win = winner(choice, random);
    if (win === choice) {
      setYourScore((prev) => prev + 1);
    } else if (win === random) {
      setComputerScore((prev) => prev + 1);
    } else {
      return null;
    }
  };
  // Choose the winner

  return (
    <div className="game">
      <h1>Rock Paper Scissor</h1>
      <div className="buttons">
        <button
          onClick={() => {
            handleClick("Rock");
          }}
          className="game-button"
        >
          Rock
        </button>
        <button
          onClick={() => {
            handleClick("Paper");
          }}
          className="game-button"
        >
          Paper
        </button>
        <button
          onClick={() => {
            handleClick("Scissor");
          }}
          className="game-button"
        >
          Scissor
        </button>
      </div>
      <div className="game-info">
        <h3>Your Choice : {Click}</h3>
        <h3>Computer Choose :{Gen}</h3>
        <h3>Your Score :{YourScore}</h3>
        <h3>Computer Score :{ComputerScore}</h3>
      </div>
    </div>
  );
}

export default Game;
