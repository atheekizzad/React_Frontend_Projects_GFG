import React, { useState } from "react";
import "./Counter.css";
import sample from "../assets/sample.png";

function Counter() {
  const [text, setText] = useState("");
  const [letters, setLetters] = useState(0);
  const [words, setWords] = useState(0);
  const [alphabetCount, setAlphabetCount] = useState(0);
  const [numericCount, setNumericCount] = useState(0);
  const [alphaNumericCount, setAlphaNumericCount] = useState(0);
  const [whiteSpaceCount, setWhiteSpaceCount] = useState(0);
  const [punctuationCount, setPunctuationCount] = useState(0);

  const handleChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);
    // trim spaces start and end
    const trimmedText = inputText.trim();
    // array for each word
    const countWordsArray = trimmedText.split(/\s+/).filter(Boolean);
    //split(/\s+/) means “split whenever there’s one or more spaces”
    // /.filter(Boolean) removes empty strings in case there were multiple spaces.
    //"I am King".split(/\s+/) → ["I", "am", "King"]
    const countOfWords = countWordsArray.length;
    setWords(countOfWords);
    //Count of Only Letters
    const onlyLetters = trimmedText.replace(/\s/g, ""); //"I am King" → remove spaces → "IamKing"
    const countOfLetters = onlyLetters.length;
    setLetters(countOfLetters);
    //alphabetCount
    const onlyAlphabet = inputText.replace(/[^a-zA-Z]/g, "");
    setAlphabetCount(onlyAlphabet.length);
    //numericCount
    const onlyNumeric = inputText.replace(/[^0-9]/g, "");
    setNumericCount(onlyNumeric.length);
    //handleAlphaNumericCount
    const alphaNumber = inputText.replace(/[^a-zA-Z0-9]/g, "");
    setAlphaNumericCount(alphaNumber.length);
    //whiteSpaceCount
    const whiteSpace = inputText.match(/\s/g) || [];
    setWhiteSpaceCount(whiteSpace.length);
    //If there are no matches, .match() returns null, and accessing .length will cause an error.
    //punctuationCount
    const regexCriteria = /[.,;:!?'"\-_[\]{}()\\/@#$%^&*+=<>`~]/g;
    const punctuation = inputText.match(regexCriteria) || [];
    setPunctuationCount(punctuation.length);
    //If there are no matches, .match() returns null, and accessing .length will cause an error.
  };

  return (
    <div className="container">
      <h2 class="counter-title">📝 Word & Character Counter ✏️🔢</h2>
      <textarea rows={5} cols={50} value={text} onChange={handleChange} />
      <div className="output-grid">
        <div className="output-box letters">
          <div className="label">Letters</div>
          <div className="value">{letters}</div>
        </div>
        <div className="output-box words">
          <div className="label">Words</div>
          <div className="value">{words}</div>
        </div>
        <div className="output-box alphabet">
          <div className="label">Alphabet</div>
          <div className="value">{alphabetCount}</div>
        </div>
        <div className="output-box numeric">
          <div className="label">Numeric</div>
          <div className="value">{numericCount}</div>
        </div>
        <div className="output-box alphanumeric">
          <div className="label">Alpha Numeric</div>
          <div className="value">{alphaNumericCount}</div>
        </div>
        <div className="output-box whitespace">
          <div className="label">White Space</div>
          <div className="value">{whiteSpaceCount}</div>
        </div>
        <div className="output-box punctuation">
          <div className="label">Punctuation</div>
          <div className="value">{punctuationCount}</div>
        </div>
        <div className="output-box image">
          <img src={sample} />
        </div>
      </div>
    </div>
  );
}

export default Counter;
