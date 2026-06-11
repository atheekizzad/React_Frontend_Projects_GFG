import React, { useState } from "react";
import Qbank from "./Qbank";
import "./showpage.css";
import ListScore from "./ListScore";

function Showpage() {
  const [currentquestion, setCurrentquestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedoption] = useState([]);
  const [quizfinished, setQuizfinshed] = useState(false);
  const [username, setUsername] = useState("");
  const [screenscore, setScreenscore] = useState(false);

  const handleselectoption = (option) => {
    const nowAnswerArray = [...selectedOption];
    nowAnswerArray[currentquestion] = option;
    setSelectedoption(nowAnswerArray);
  };

  const handleAnswerClick = () => {
    if (selectedOption[currentquestion] === Qbank[currentquestion].answer) {
      setScore((prevscore) => prevscore + 1);
    } else if (currentquestion < Qbank.length - 1) {
      setCurrentquestion((prevquestion) => prevquestion + 1);
    } else {
      setQuizfinshed(true);
    }
  };

  const handleGoBack = () => {
    if (currentquestion > 0) {
      setCurrentquestion((prev) => prev - 1);
    } else {
      return;
    }
  };
  const handleGoNext = () => {
    if (currentquestion < Qbank.length - 1) {
      setCurrentquestion((prev) => prev + 1);
    } else {
      return;
    }
  };

  const handleinput = (e) => {
    const a = e.target.value;
    setUsername(a);
  };
  const saveScore = () => {
    const userScore = { name: username, score: score };
    const storedScores = JSON.parse(localStorage.getItem("highScores")) || [];
    console.log("Saving score:", userScore);
    const updatetheScore = [...storedScores, userScore];
    updatetheScore.sort((a, b) => b.score - a.score);
    localStorage.setItem("highScores", JSON.stringify(updatetheScore));
  };
  const showscores = () => {
    setScreenscore(true);
  };
  const hidescore = () => {
    setScreenscore(false);
  };

  return (
    <div className="quiz-container">
      {!screenscore ? (
        <div>
          <ListScore></ListScore>
          <button onClick={hidescore}>Get back to Quiz</button>
        </div>
      ) : (
        <div>
          <h1>Quiz App</h1>
          <button onClick={showscores}>Show HighScores</button>
          {!quizfinished ? (
            <div>
              <h3 className="question">
                {Qbank[currentquestion].id}.{Qbank[currentquestion].question}
              </h3>

              {Qbank[currentquestion].options.map((option, index) => (
                <div key={index} className="option-container">
                  <input
                    id={index}
                    type="radio"
                    value={option}
                    onChange={() => handleselectoption(option)}
                    checked={selectedOption[currentquestion] === option}
                  />
                  <label htmlFor={index}>{option}</label>
                </div>
              ))}
              <button onClick={handleGoBack}>Previous</button>
              <button
                onClick={handleAnswerClick}
                disabled={!selectedOption[currentquestion]}
                className="quiz-button"
              >
                {currentquestion === Qbank.length - 1 ? "Finish" : "Submit"}
              </button>
              <button onClick={handleGoNext}>Next</button>
            </div>
          ) : (
            <div>
              <h3 className="score-message">Your Score is : {score}</h3>
              <input type="text" value={username} onChange={handleinput} />
              <button onClick={saveScore}>Save Score</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Showpage;
