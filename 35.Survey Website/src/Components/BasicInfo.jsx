import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/BasicInfo.css";
function BasicInfo(props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [alertMsg, setAlertMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !contact) {
      setAlertMsg("All fields necessary!");
    } else {
      props.BasicData(name, email, contact);
      localStorage.setItem(
        "basicInfo",
        JSON.stringify({ name, email, contact })
      );
      navigate("/questions");
    }
  };
  const handleBack = () => {
    navigate("/");
  };
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("basicInfo"));
    if (saved) {
      setName(saved.name);
      setEmail(saved.email);
      setContact(saved.contact);
    }
  }, []);
  return (
    <div className="basicinfo-container">
      <div className="form-header">
        <h2>Introductory Details</h2>
        <button onClick={handleBack}>Back</button>
      </div>

      <form onSubmit={handleSubmit} className="basicinfo-form">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Enter Your Name with Initials"
        />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter Your Email address"
        />
        <label htmlFor="tel">Contact</label>
        <input
          type="tel"
          id="tel"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          required
          placeholder="Enter Your Contact Number"
        />
        {alertMsg && <h2 className="alert-msg">{alertMsg}</h2>}
        <div className="basicinfo-buttons">
          {" "}
          <button type="submit" className="basicinfo-button">
            Next
          </button>
        </div>
      </form>
    </div>
  );
}

export default BasicInfo;
