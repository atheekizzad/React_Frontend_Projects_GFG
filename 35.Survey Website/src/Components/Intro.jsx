import React from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/Intro.css";
import { useState } from "react";
function Intro() {
  const navigate = useNavigate(null);
  const [hover, setHover] = useState(false);
  const handleClick = () => {
    navigate("/basicDetails");
  };
  return (
    <div className="intro-container">
      <h2>Simple Survey Website using React + Vite</h2>
      <button
        className={`intro-button ${hover ? "hover" : ""}`}
        onClick={handleClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        Start Survey
      </button>
    </div>
  );
}

export default Intro;
