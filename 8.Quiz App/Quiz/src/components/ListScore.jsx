import React, { useState } from "react";
import { useEffect } from "react";
function ListScore() {
  const [HighScores, setHighScores] = useState([]);
  useEffect(() => {
    try {
      // Load high scores from localStorage
      const storedScores = JSON.parse(localStorage.getItem("highScores")) || [];
      setHighScores(storedScores);
    } catch (err) {
      console.log(err);
    }
  }, []);
  return (
    <div>
      {HighScores.length === 0 ? (
        <h3>No Highscores</h3>
      ) : (
        <div>
          <ul>
            {HighScores.map((x, index) => {
              const name = x.name;
              const score = x.score;
              return (
                <li key={index}>
                  {name}:{score}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ListScore;
