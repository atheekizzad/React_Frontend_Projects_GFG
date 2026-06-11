import React, { useEffect, useState } from "react";
import "./Word.css";
const sampleWords = [
  {
    word: "HELLO",
    description: "A common greeting to say hi.",
  },
  {
    word: "WORLD",
    description: "The planet we live on, which is full of land and water.",
  },
  {
    word: "JAVASCRIPT",
    description:
      "A popular programming language for building interactive websites and provides behaviour to applications.",
  },
  {
    word: "REACT",
    description:
      "A Javascript library in which we have written this project code",
  },
  {
    word: "PROGRAMMING",
    description:
      "The process of developing code to assist computers to perform tasks.",
  },
  {
    word: "GEEKSFORGEEKS",
    description: "An educational website for computer science 'geeks.'",
  },
];

function Word() {
  const [word, setWord] = useState("");
  const [hint, setHint] = useState("");
  const [answerBox, setAnswerBox] = useState([]);
  const [choiceBox, setChoiceBox] = useState([]);
  const [score, setScore] = useState(0);
  const [notify, setNotify] = useState("");
  const [help, setHelp] = useState(3);
  const [wrongGuess, setWrongGuess] = useState(0);
  const [waiting, setWaiting] = useState(false);

  const getRandomWord = () => {
    const randomWordIndex = Math.floor(Math.random() * sampleWords.length);
    const randomWord = sampleWords[randomWordIndex].word;
    const hint = sampleWords[randomWordIndex].description;
    setWord(randomWord);
    setHint(hint);
  };
  const ChoiceLetter = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    setChoiceBox(letters);
  };

  useEffect(() => {
    if (wrongGuess >= 3) {
      setNotify("Game Over");
      setWaiting(true);
      setTimeout(() => {
        getRandomWord();
        ChoiceLetter();
        setWrongGuess(0); // reset wrong guesses after game over
        setAnswerBox([]); // reset answer box too
        setHelp(3);
        setScore(0);
        setNotify("");
        setWaiting(false);
      }, 3000);
    }
  }, [wrongGuess]);
  useEffect(() => {
    getRandomWord();
    ChoiceLetter();
  }, []);

  const handleChoiceClick = (x) => {
    setAnswerBox((prev) => [...prev, x]);
  };

  const handleGuess = () => {
    if (answerBox.join("") === word) {
      setScore((score) => score + 1);
      setNotify("Correctly Guess");
      setWaiting(true);
      setTimeout(() => {
        getRandomWord();
        setAnswerBox([]);
        setNotify("");
        setWaiting(false);
        setHelp(3);
      }, 3000);
    } else {
      setNotify("Guessing was wrong");
      setWrongGuess((prev) => prev + 1);
      setWaiting(true);
      setTimeout(() => {
        setNotify("");
        setAnswerBox([]);
        setWaiting(false);
      }, 3000);
      setScore((score) => {
        return score > 0 ? score - 1 : 0;
      });
    }
  };

  const handleHelp = () => {
    if (help > 0) {
      const unrevealedLetters = word.split(""); //// Output: ["H", "E", "L", "L", "O"]
      const nextIndex = answerBox.length;
      if (nextIndex === 0) {
        if (nextIndex < unrevealedLetters.length) {
          const nextLetter = unrevealedLetters[nextIndex];
          setAnswerBox((prev) => [...prev, nextLetter]);
          setHelp((s) => s - 1);
        }
      } else {
        for (let i = 0; i < nextIndex; i++) {
          if (answerBox[i] != unrevealedLetters[i]) {
            const fixedAnswer = [...answerBox];
            fixedAnswer[i] = unrevealedLetters[i];
            setAnswerBox(fixedAnswer);
            setHelp((s) => s - 1);
            return;
          }
        }
        if (nextIndex < unrevealedLetters.length) {
          setAnswerBox([...answerBox, unrevealedLetters[nextIndex]]);
          setHelp((s) => s - 1);
        }
      }
    }
  };

  const handleUndo = () => {
    if (answerBox.length > 0 && !waiting) {
      setAnswerBox((prev) => prev.slice(0, -1));
    }
  };
  const resetGame = () => {
    setScore(0);
    setHelp(3);
    setWrongGuess(0);
    setAnswerBox([]);
    setNotify("");
    setWaiting(false);
    getRandomWord();
    ChoiceLetter();
  };
  return (
    <div className="app-wrapper">
      <div className="word-game-container">
        <h1> 🔠Word Guessing Game</h1>
        <h3>Description</h3>
        <h3>{hint}</h3>
        <div className="answer-box">
          {Array.from({ length: word.length }).map((_, index) => (
            <div key={index} className="letter-slot">
              {answerBox[index] || ""}
            </div>
          ))}
        </div>
        <div className="letter-buttons">
          {choiceBox.map((choice, index) => {
            return (
              <button
                key={index}
                onClick={() => handleChoiceClick(choice)}
                disabled={waiting}
              >
                {choice}
              </button>
            );
          })}
        </div>
        <div className="controls">
          {" "}
          <button
            onClick={handleGuess}
            disabled={waiting || answerBox.length === 0}
          >
            Guess
          </button>
          <button onClick={handleHelp} disabled={help === 0 || waiting}>
            💡 Get Hint ({help} left)
          </button>
          <button
            onClick={handleUndo}
            disabled={waiting || answerBox.length === 0}
          >
            ⬅️ Undo
          </button>
          <button onClick={resetGame} disabled={waiting}>
            Restart Game
          </button>
        </div>

        <div
          className={`status ${
            notify === "Correctly Guess"
              ? "correct"
              : notify === "Guessing was wrong"
              ? "wrong"
              : notify === "Game Over"
              ? "game-over"
              : ""
          }`}
        >
          {notify}
        </div>
        <div className="score-info">
          <div>🏆 Score: {score}</div>
          <div>❗ Wrong Guesses: {wrongGuess}/3</div>
        </div>
      </div>
    </div>
  );
}

export default Word;
