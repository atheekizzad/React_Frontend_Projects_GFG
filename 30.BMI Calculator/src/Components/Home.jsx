import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import themeImg from "../assets/theme.png"; // Import image
function Home() {
  return (
    <div className="home-container">
      <img src={themeImg} alt="theme" />
      <h1>Welcome to Health Meters</h1>

      <div className="link-buttons">
        {" "}
        <Link className="link-button" to="/bmi">
          BMI Calculator
        </Link>
        <Link className="link-button" to="/nutrition">
          Nutrition Meter
        </Link>
      </div>
    </div>
  );
}

export default Home;
