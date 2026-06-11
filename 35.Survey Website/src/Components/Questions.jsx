import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/Questions.css";

function Questions(props) {
  const [profession, setProfession] = useState("");
  const [otherProfession, setOtherProfession] = useState("");
  const [interests, setInterests] = useState("");
  const [otherInterests, setOtherInterests] = useState("");
  const [media, setMedia] = useState("");
  const [otherMedia, setOtherMedia] = useState("");
  const navigate = useNavigate(null);
  const [alertMsg, setAlertMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    let finalProfession = profession;
    let finalInterests = interests;
    let finalMedia = media;
    if (!profession || !interests || !media) {
      setAlertMsg("Please checked required Fields");
      return;
    } else {
      if (profession === "Others") {
        finalProfession = otherProfession;
      }
      if (interests === "Others") {
        finalInterests = otherInterests;
      }
      if (media === "Others") {
        finalMedia = otherMedia;
      }
    }
    props.addQuestionData(finalProfession, finalInterests, finalMedia);
    localStorage.setItem(
      "questions",
      JSON.stringify({
        otherProfession,
        profession,
        otherInterests,
        media,
        interests,
        otherMedia,
      })
    );
    navigate("/details");
  };
  const handleBack = () => {
    navigate("/basicDetails");
  };
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("questions"));
    if (saved) {
      setProfession(saved.profession);
      setOtherProfession(saved.otherProfession);
      setInterests(saved.interests);
      setOtherInterests(saved.otherInterests);
      setMedia(saved.media);
      setOtherMedia(saved.otherMedia);
    }
  }, []);
  return (
    <div className="questions-container">
      <h2>Details</h2>
      <button onClick={handleBack} className="button-back">
        Back
      </button>

      <form onSubmit={handleSubmit} className="questions-form">
        <div className="questions-section">
          <label htmlFor="profession">What is your Profession</label>
          <div className="radio-option">
            <input
              type="radio"
              id="student"
              value="student"
              checked={profession === "student"}
              onChange={(e) => setProfession(e.target.value)}
            />
            <label htmlFor="student">Student</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="Teacher"
              value="Teacher"
              checked={profession === "Teacher"}
              onChange={(e) => setProfession(e.target.value)}
            />
            <label htmlFor="Teacher">Teacher</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="Software Engineer"
              value="Software Engineer"
              checked={profession === "Software Engineer"}
              onChange={(e) => setProfession(e.target.value)}
            />
            <label htmlFor="Software Engineer">Software Engineer</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="Others"
              value="Others"
              checked={profession === "Others"}
              onChange={(e) => setProfession(e.target.value)}
            />
            <label htmlFor="Others">Others</label>
          </div>
          {profession === "Others" && (
            <input
              type="text"
              value={otherProfession}
              onChange={(e) => setOtherProfession(e.target.value)}
              placeholder="Please specify your profession"
            />
          )}
        </div>

        <div className="questions-section">
          <label htmlFor="interest">What are your interests</label>
          <div className="radio-option">
            <input
              type="radio"
              id="DSA"
              value="DSA"
              checked={interests === "DSA"}
              onChange={(e) => setInterests(e.target.value)}
            />
            <label htmlFor="DSA">DSA</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="Full Stack Development"
              value="Full Stack Development"
              checked={interests === "Full Stack Development"}
              onChange={(e) => setInterests(e.target.value)}
            />
            <label htmlFor="Full Stack Development">
              Full Stack Development
            </label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="Data Science"
              value="Data Science"
              checked={interests === "Data Science"}
              onChange={(e) => setInterests(e.target.value)}
            />
            <label htmlFor="Data Science">Data Science</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="Competitive Programming"
              value="Competitive Programming"
              checked={interests === "Competitive Programming"}
              onChange={(e) => setInterests(e.target.value)}
            />
            <label htmlFor="Competitive Programming">
              Competitive Programming
            </label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="OthersInterests"
              value="Others"
              checked={interests === "Others"}
              onChange={(e) => setInterests(e.target.value)}
            />
            <label htmlFor="OthersInterests">Others:</label>
          </div>
          {interests === "Others" && (
            <input
              type="text"
              value={otherInterests}
              onChange={(e) => setOtherInterests(e.target.value)}
              placeholder="Please specify your interests"
            />
          )}
        </div>

        <div className="questions-section">
          <label htmlFor="hear">Where did you hear about us?</label>
          <div className="radio-option">
            <input
              type="radio"
              id="newspaper"
              value="News Paper"
              checked={media === "News Paper"}
              onChange={(e) => setMedia(e.target.value)}
            />
            <label htmlFor="newspaper">News Paper</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="LinkedIn"
              value="LinkedIn"
              checked={media === "LinkedIn"}
              onChange={(e) => setMedia(e.target.value)}
            />
            <label htmlFor="LinkedIn">LinkedIn</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="Instagram"
              value="Instagram"
              checked={media === "Instagram"}
              onChange={(e) => setMedia(e.target.value)}
            />
            <label htmlFor="Instagram">Instagram</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="others"
              value="Others"
              checked={media === "Others"}
              onChange={(e) => setMedia(e.target.value)}
            />
            <label htmlFor="others">Others</label>
          </div>
          {media === "Others" && (
            <input
              type="text"
              value={otherMedia}
              onChange={(e) => setOtherMedia(e.target.value)}
              placeholder="Please specify"
            />
          )}
        </div>

        {alertMsg && <h2 className="alert-msg">{alertMsg}</h2>}

        <div className="buttons-container">
          <button type="submit" className="button-primary">
            Next
          </button>
        </div>
      </form>
    </div>
  );
}

export default Questions;
