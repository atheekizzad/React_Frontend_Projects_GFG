import React from "react";
import "./Guessnumber.css";
function GuessNumber(props) {
  let results;
  const x = props.inputnumber;
  const DbNumber = props.DbNumber;
  if (x !== "" && DbNumber !== "") {
    const inputNumber = Number(x);
    const datano = Number(DbNumber);
    if (isNaN(inputNumber) || inputNumber < 1 || inputNumber > 20) {
      results = "Enter valid Input";
    } else if (inputNumber > DbNumber) {
      results = "Higher";
    } else if (inputNumber < DbNumber) {
      results = "Lower";
    } else if (inputNumber === DbNumber) {
      results = "Correct 100%";
    }
  } else {
    results = "Enter valid Input";
  }

  return (
    <div className="guess-number">
      <h3>Your Guess is :{results}</h3>
      <h3>The Secret Number is : {DbNumber}</h3>
    </div>
  );
}

export default GuessNumber;
