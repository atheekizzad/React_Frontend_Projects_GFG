import React, { useState } from "react";
import "./Theme.css";
function Theme(props) {
  const handleClick = () => {
    if (!props.dark) {
      props.setDark(true);
    } else {
      props.setDark(false);
    }
  };
  return (
    <div>
      <button className="theme-toggle-button" onClick={handleClick}>
        Toggle Theme
      </button>
    </div>
  );
}

export default Theme;
