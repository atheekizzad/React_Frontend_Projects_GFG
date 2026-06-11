import React, { useState, useEffect } from "react";
import GuessNumber from "./GuessNumber";
import "./Numberhub.css";

function NumberHub() {
  const [inNumb, setinNumb] = useState("");
  const [secret, setSecret] = useState("");
  const [disable, setDisable] = useState(false);
  useEffect(() => {
    console.log(secret); // Log secret whenever it changes
  }, [secret]);

  const handlechange = (e) => {
    let a = e.target.value;
    setinNumb(a);
    setDisable(false);
  };
  const x = () => {
    setDisable(true);
    setTimeout(() => {
      setSecret(Math.floor(Math.random() * 20 + 1));
    }, 2000);
  };

  return (
    <div className="number-hub">
      <label htmlFor="numb">Enter the number</label>
      <input
        type="number"
        id="numb"
        name="input"
        value={inNumb || ""}
        onChange={handlechange}
      />
      <button onClick={x} disabled={disable}>
        Click to check
      </button>

      <GuessNumber inputnumber={inNumb} DbNumber={secret} />
    </div>
  );
}

export default NumberHub;
