import React, { useState } from "react";
import Output from "./Output";
import "./Input.css";

function Input() {
  const [word, setWord] = useState("");
  return (
    <>
      {" "}
      <div className="inputContainer">
        <h1>Dictionary</h1>
        <label htmlFor="wordSearch">Enter Your Word</label>
        <input
          type="text"
          name="wordSearch"
          className="inputContainer"
          placeholder="Search...."
          onChange={(e) => setWord(e.target.value)}
          value={word}
        />
      </div>
      <Output searchedword={word} />
    </>
  );
}

export default Input;
