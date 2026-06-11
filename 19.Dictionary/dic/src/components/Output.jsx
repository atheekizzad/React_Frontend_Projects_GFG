import React, { useRef, useState, useEffect } from "react";
import "./Output.css";
function Output(props) {
  const [findings, setfindings] = useState(null);
  const [msg, setMsg] = useState("");
  const audioRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const searchingWord = props.searchedword;
  const getMeaning = async (searchWord) => {
    setMsg("");
    setLoading(true);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0; // Reset to start
    }
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${searchWord}`
      );
      if (!res.ok) {
        throw new Error();
      } else {
        const data = await res.json();
        console.log(data[0]);
        setfindings(data[0]);
      }
    } catch (err) {
      console.error(err);
      setMsg("Fetched failed");
      setfindings("");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    // If findings change, reset and stop previous audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [findings]);
  return (
    <div className="outputContainer">
      <button onClick={() => getMeaning(searchingWord)}>Search</button>
      {loading && <h3 className="loadingMessage">Loading</h3>}
      {msg && <h3 className="errorMessage">{msg}</h3>}
      {findings && !loading && (
        <div>
          <h3>Searched Word : {findings.word}</h3>
          <h4>Parts of Speech: {findings.meanings[0].partOfSpeech}</h4>
          <p>Definition : {findings.meanings[0].definitions[0].definition}</p>
          <p>Example : {findings.meanings[0].definitions[0].example}</p>
          <audio
            controls
            className="audioPlayer"
            onEnded={(e) => (e.target.currentTime = 0)}
            ref={audioRef}
          >
            <source src={findings.phonetics[0].audio} type="audio/mp3" />
          </audio>
        </div>
      )}
    </div>
  );
}

export default Output;
