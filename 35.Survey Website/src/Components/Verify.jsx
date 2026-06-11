import React from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/Verify.css";
import axios from "axios";
function Verify(props) {
  const navigate = useNavigate(null);

  const sendDatatoBackend = async () => {
    const data = {
      name: props.basicData.name,
      email: props.basicData.email,
      contact: props.basicData.contact,
      profession: props.questionData.profession,
      interests: props.questionData.interests,
      media: props.questionData.media,
    };
    try {
      const response = await axios.post("http://localhost:5000/submit", data);
      console.log(response.data.message);
    } catch (err) {
      console.error(err);
      alert("failed to Post");
    }
  };

  const handleSubmit = () => {
    sendDatatoBackend();
    navigate("/thanks");
  };
  const handleBack = () => {
    navigate("/questions");
  };
  return (
    <div className="verify-container">
      <div className="verify-card">
        <h2>Verify Your Details</h2>
        {props.basicData && props.questionData ? (
          <>
            <div className="verify-section">
              <p>Name : {props.basicData.name}</p>
              <p>Email : {props.basicData.email}</p>
              <p>Contact : {props.basicData.contact}</p>
            </div>
            <div className="verify-section">
              <p>Profession : {props.questionData.profession}</p>
              <p>Interest : {props.questionData.interests}</p>
              <p>media : {props.questionData.media}</p>
            </div>
            <div className="verify-buttons">
              <button type="submit" onClick={handleSubmit}>
                Submit
              </button>
              <button onClick={handleBack}>Back</button>
            </div>
          </>
        ) : (
          <p className="loading-text">Please wait...</p>
        )}
      </div>
    </div>
  );
}

export default Verify;
