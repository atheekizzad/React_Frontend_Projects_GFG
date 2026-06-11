import React, { useState } from "react";
import "./SearchBox.css";
function SearchBox(props) {
  const [valued, setValued] = useState("");
  const handleChange = (e) => {
    props.addname(e.target.value);
    props.gen();
  };
  const startListen = (e) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.start();
    recognition.onresult = (e) => {
      const spokentext = e.results[0][0].transcript;
      props.addname(spokentext);
      setValued(spokentext);
    };
  };
  return (
    <div className="search-box-container">
      <input
        type="text"
        onChange={handleChange}
        value={valued}
        placeholder="type here....."
      />
      <button onClick={startListen}>🎤 Speak</button>
    </div>
  );
}

export default SearchBox;
