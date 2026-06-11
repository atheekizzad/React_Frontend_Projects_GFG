import React, { useState } from "react";
import "./Lyrics.css";
import Suggestions from "./Suggestion/Suggestions";
import Previewer from "./Spotify/Previewer";

function Lyrics() {
  const [artist, setArtist] = useState("");
  const [song, setSong] = useState("");
  const [lyrics, setLyrics] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggest, setSuggest] = useState([]);

  const handleClick = async (artist, song) => {
    console.log(artist, song);
    if (!song || !artist) {
      setError("Please enter song Name ");
    } else {
      setError("");
      setLoading(true);
      setLyrics("");
      try {
        const res = await fetch(`https://api.lyrics.ovh/v1/${artist}/${song}`);
        if (!res.ok) {
          throw new Error();
        } else {
          const data = await res.json();
          setLyrics(data.lyrics);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        setLoading(false);
        setError("Not Found");
      }
    }
  };

  const Fetch = async (title) => {
    if (title.length > 2) {
      try {
        const res = await fetch(`https://api.lyrics.ovh/suggest/${title}`);
        if (!res.ok) {
          throw new Error();
        } else {
          const data = await res.json();
          const idea = data.data;
          setSuggest(idea);
          setArtist(idea[0].artist.name);
          console.log(artist);
        }
      } catch (err) {
        console.error(err);
        setError("Not Found");
      }
    } else {
      setSuggest([]);
    }
  };

  return (
    <div className="container">
      <h2 className="title">🎶 Lyrics Finder</h2>
      <div className="input-group">
        <label htmlFor="song" className="label">
          Enter the Song Name
        </label>
        <input
          type="text"
          id="song"
          value={song}
          className="input-field"
          onChange={(e) => {
            setSong(e.target.value);
            Fetch(e.target.value);
          }}
        />
      </div>
      <button className="search-btn" onClick={() => handleClick(artist, song)}>
        Search
      </button>
      <div className="content-wrapper">
        <div className="suggestions-container">
          <Suggestions setName={setSong} suggest={suggest} />
        </div>
        <div className="preview-container">
          <Previewer name={song}></Previewer>
        </div>
      </div>

      {loading && <p className="loading"> 🎶lyrics Loading</p>}
      {error && <p className="error">{error}</p>}
      {lyrics && <pre className="lyrics">{lyrics}</pre>}
    </div>
  );
}

export default Lyrics;
