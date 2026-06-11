import React from "react";

function Score(props) {
  return (
    <div>
      <h2>Results</h2>
      <h3>Your Score is :{props.score}</h3>
    </div>
  );
}

export default Score;
