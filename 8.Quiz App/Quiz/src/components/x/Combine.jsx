import React, { useState } from "react";
import Question from "./Question";
import Score from "./Score";
import Qbank from "../Qbank";
import "./Combine.css";

function Combine() {
  const [currentquestion, setCurrentquestion] = useState(0);
  const [selectedOption, setSelectedoption] = useState({});
  const [quizEnd, setQuizEnd] = useState(false);
  const [score, setScore] = useState(0);
  const QuestionsSet = Qbank;

  const handleChange = (option) => {
    setSelectedoption((prev) => ({
      ...prev,
      [currentquestion]: option,
    }));
  };
  const handleSubmit = () => {
    handleScore();

    if (currentquestion < QuestionsSet.length - 1) {
      setCurrentquestion((prev) => prev + 1);
    } else {
      setQuizEnd(true);
    }
  };
  const handleScore = () => {
    if (
      selectedOption[currentquestion] === QuestionsSet[currentquestion].answer
    ) {
      setScore((prev) => prev + 1);
    }
  };

  const PreviousQ = () => {
    if (currentquestion > 0) {
      setCurrentquestion((prev) => prev - 1);
    }
  };
  const NextQ = () => {
    if (currentquestion < QuestionsSet.length - 1) {
      setCurrentquestion((prev) => prev + 1);
    }
  };
  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>
      {!quizEnd ? (
        <div className="question-card">
          <Question
            currentquestion={currentquestion}
            totalQuestion={QuestionsSet.length}
            question={QuestionsSet[currentquestion].question}
            id={QuestionsSet[currentquestion].id}
            options={QuestionsSet[currentquestion].options}
            selectedOption={selectedOption[currentquestion]}
            onChange={handleChange}
            onSubmit={handleSubmit}
            previous={PreviousQ}
            next={NextQ}
          ></Question>
        </div>
      ) : (
        <div className="score-card">
          <Score score={score} />
        </div>
      )}
    </div>
  );
}

export default Combine;
