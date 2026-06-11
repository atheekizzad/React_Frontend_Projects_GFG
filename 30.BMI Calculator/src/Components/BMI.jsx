import React from "react";
import { useState } from "react";
import "./BMI.css";
function BMI() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBMI] = useState("");
  const [status, setStatus] = useState("");

  const handleClick = () => {
    if (!weight || !height) {
      alert("Please add weight and height");
    } else if (weight <= 0 || height <= 0) {
      alert("Invalid Input");
    } else {
      const heightToMeter = parseFloat(height) / 100;
      const bmiValue = (
        parseFloat(weight) /
        (heightToMeter * heightToMeter)
      ).toFixed(2);
      setBMI(bmiValue);

      let bmiStatus;
      switch (true) {
        case bmiValue < 18.5:
          bmiStatus = "Under Weight 😟";
          break;
        case bmiValue < 24.9:
          bmiStatus = "Normal Weight 💪";
          break;
        case bmiValue < 29.9:
          bmiStatus = "Over Weight 😅";
          break;
        default:
          bmiStatus = "Obesity ⚠️";
          break;
      }
      setStatus(bmiStatus);
    }
  };

  const handleReset = () => {
    setHeight("");
    setWeight("");
    setBMI("");
    setStatus("");
  };

  const tip = (status) => {
    switch (status) {
      case "Under Weight 😟":
        return "Consider a nutrient-rich diet";
      case "Normal Weight 💪":
        return "Keep up the healthy lifestyle!";
      case "Over Weight 😅":
        return "Try adding physical activity daily";
      case "Obesity ⚠️":
        return "Consult a doctor for a healthy plan";
      default:
    }
  };
  return (
    <div className="main-wrapper">
      <div className="bmi-container">
        <h2>BMI Calculator</h2>
        <label htmlFor="weight">Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter Your Weight"
          id="weight"
        />
        <label htmlFor="height">Height (cm)</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Enter Your Height"
          id="height"
        />
        <button onClick={handleClick}>Calculate</button>
        <div
          className={`result ${
            status === "Under Weight"
              ? "status-underweight"
              : status === "Normal Weight"
              ? "status-normal"
              : status === "Over Weight"
              ? "status-overweight"
              : status === "Obesity"
              ? "status-obesity"
              : ""
          }`}
        >
          {status && (
            <>
              <h2>BMI : {bmi}</h2>
              <h2>BMI Status :{status}</h2>
              {status && (
                <p className="health-tip">Health Advice : {tip(status)}</p>
              )}
              <button className="reset-btn" onClick={handleReset}>
                Reset
              </button>
            </>
          )}
        </div>
      </div>
      <div className="legend">
        <h3>BMI Categories:</h3>
        <ul>
          <li>
            <span className="dot" style={{ backgroundColor: "#cc6600" }}></span>
            Underweight: BMI ≤ 18.5
          </li>
          <li>
            <span className="dot" style={{ backgroundColor: "#2e7d32" }}></span>
            Normal weight: 18.5 – 24.9
          </li>
          <li>
            <span className="dot" style={{ backgroundColor: "#ff8c00" }}></span>
            Overweight: 25 – 29.9
          </li>
          <li>
            <span className="dot" style={{ backgroundColor: "#d32f2f" }}></span>
            Obesity: BMI ≥ 30
          </li>
        </ul>
      </div>
    </div>
  );
}

export default BMI;
