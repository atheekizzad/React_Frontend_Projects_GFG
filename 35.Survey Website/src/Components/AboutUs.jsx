import React from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/AboutUs.css";
function AboutUs() {
  const navigate = useNavigate(null);
  const handleClick = () => {
    navigate("/");
  };
  return (
    <div className="aboutus-container">
      <div className="aboutus-card">
        <h3>This is About Section</h3>
        <p>This is a survey website example using ReactJS</p>
        <button onClick={handleClick}>Main Menu</button>
      </div>
    </div>
  );
}

export default AboutUs;
