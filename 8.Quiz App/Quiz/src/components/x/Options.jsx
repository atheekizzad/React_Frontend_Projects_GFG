import React from "react";
import "./Options.css";

function Options(props) {
  return (
    <div className="options-container">
      {props.options.map((option, index) => (
        <div key={index} className="option-item">
          <input
            type="radio"
            id={index}
            name="option"
            value={option}
            onChange={() => props.onChange(option)}
            checked={props.selectedOption === option}
            className="radio-input"
          />
          <label htmlFor={index} className="radio-label">
            {option}
          </label>
        </div>
      ))}
    </div>
  );
}

export default Options;
