import React, { useState } from "react";
import "./Sug.css";
function Suggestions(props) {
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);

  const handleClick = (x) => {
    props.setName(x);
    setSelectedSuggestion(x);
  };

  return (
    <>
      {props.suggest.length > 0 && (
        <div className="sug">
          <ul>
            {props.suggest.map((sug, index) => {
              return (
                <li
                  key={index}
                  onClick={() => handleClick(sug.title)}
                  className={selectedSuggestion === sug.title ? "selected" : ""}
                >
                  {sug.title}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}

export default Suggestions;
