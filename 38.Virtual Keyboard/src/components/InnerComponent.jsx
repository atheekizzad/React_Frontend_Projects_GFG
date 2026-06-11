import React from "react";
import "../css/InnerComponent.css";
function InnerComponent(props) {
  let label = "";
  let buttonClass = "keyboard-key";
  if (typeof props.keyData === "string") {
    label =
      props.capsLock || props.shift
        ? props.keyData.toUpperCase()
        : props.keyData.toLowerCase();
  } else if (props.keyData.key) {
    label = props.keyData.key;
    if (label === "Space") {
      buttonClass += " space";
    } else if (label === "Caps Lock") {
      buttonClass += " caps-lock";
      if (props.capsLock) {
        buttonClass += " active-caps";
      }
    } else if (label === "Enter") {
      buttonClass += " enter";
    } else if (label === "Shift") {
      buttonClass += " shift";
      if (props.shift) {
        buttonClass += " active-shift";
      }
    } else if (label === "Backspace") {
      buttonClass += " backspace";
    } else {
      buttonClass = "keyboard-key";
    }
  } else if (props.keyData.lower && props.keyData.upper) {
    label = props.shift ? props.keyData.lower : props.keyData.upper;
  }
  return (
    <button onClick={props.handleKeyPress} className={buttonClass}>
      {label}
    </button>
  );
}

export default InnerComponent;
