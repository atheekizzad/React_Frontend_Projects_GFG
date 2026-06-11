import React, { useEffect, useRef, useState } from "react";
import keyRow from "../data/KeyRaws.js";
import InnerComponent from "./InnerComponent.jsx";
import "../css/VirtualKeyBoard.css";
import { FaReact } from "react-icons/fa";

function VirtualKeyBoard() {
  const [keyboardKeys, setKeyboardKeys] = useState(keyRow);
  const [input, setInput] = useState("");
  const [capsLock, setCapsLock] = useState(false);
  const [shift, setShift] = useState(false);
  const textAreaFocus = useRef(null);

  const onPress = (key) => {
    if (typeof key === "string") {
      const isUpper = capsLock !== shift;
      const char = isUpper ? key.toUpperCase() : key.toLowerCase();

      setInput((prev) => prev + char);
      setShift(false);
    } else if (key.key) {
      switch (key.key) {
        case "Backspace":
          setInput((prev) => prev.slice(0, -1));
          break;
        case "Tab":
          setInput((prev) => prev + "\t");
          break;
        case "Caps Lock":
          setCapsLock(!capsLock);
          setShift(false);
          break;
        case "Enter":
          setInput((prev) => prev + "\n");
          break;
        case "Shift":
          setShift(!shift);
          break;
        case "Space":
          setInput((prev) => prev + " ");
          break;
        case "Ctrl":
          handleDummy();
          break;
        case "🪟":
          handleDummy();
          break;
        case "Alt":
          handleDummy();
          break;
        case "←":
          handleDummy();
          break;
        case "→":
          handleDummy();
          break;
      }
    } else if (key.lower && key.upper) {
      const char = shift ? key.lower : key.upper;
      setInput((prev) => prev + char);
      setTimeout(() => {
        setShift(false);
      }, 2000);
    }
  };

  const handleDummy = () => {
    alert("It is Dummy");
  };
  useEffect(() => {
    textAreaFocus.current.focus();
  }, [input]);

  return (
    <div className="keyboard-wrapper">
      <h2 className="keyboard-title">
        <FaReact className="react-icon"></FaReact>Virtual KeyBoard using React
      </h2>

      <textarea
        ref={textAreaFocus}
        rows="4"
        value={input}
        className="keyboard-textarea"
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="keyboard">
        {keyboardKeys.map((keyRow, indexRow) => (
          <div className="keyboard-row" key={indexRow}>
            {keyRow.map((keys, indexKey) => (
              <InnerComponent
                keyData={keys}
                key={indexKey}
                handleKeyPress={() => onPress(keys)}
                capsLock={capsLock}
                shift={shift}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default VirtualKeyBoard;
