import React, { useState } from "react";
import movieTrailer from "movie-trailer";
import ReactPlayer from "react-player";
import Details from "./Details";
import "./MovieSearchLib.css";
import Suggestion from "./Suggestion";
function MovieSearchLib() {
  const [filter, setFilter] = useState([]);
  const [trailerSug, setTrailersug] = useState([]);
  const [trailerURL, setTrailerURL] = useState("");
  const [movieTitle, setMovieTitle] = useState("");
  const [alerts, setAlerts] = useState("");
  const [trigger, setTrigger] = useState(false);

  const trailerSearch = async (title) => {
    try {
      const url = await movieTrailer(title, { multi: true });
      console.log(url);
      if (url == null) {
        setAlerts("No Movies Found");
        setTrailerURL("");
        setTrailersug([]);
      } else {
        setAlerts("");
        setTrailerURL(url[0]);
        setTrailersug(url);
        setFilter(url.slice(1));
      }
    } catch (err) {
      console.error(err);
      setAlerts("Fetching Failed");
    }
  };

  const handleClick = () => {
    if (!movieTitle) {
      setAlerts("Please Enter the Movie Name");
    } else {
      setAlerts("");
      trailerSearch(movieTitle);
      setTrigger(true);
    }
  };

  return (
    <div className="movie-container">
      <div className="search-section">
        <label htmlFor="name">Enter the Movie</label>
        <input
          id="name"
          type="text"
          value={movieTitle}
          onChange={(e) => setMovieTitle(e.target.value)}
        />

        <button onClick={handleClick}>Search</button>

        <div>{alerts && <h3 className="alert-text">{alerts}</h3>}</div>
      </div>
      <div className="details-section">
        {trailerURL && (
          <ReactPlayer url={trailerURL} controls={true} playing={false} />
        )}
      </div>

      <div className="overview">
        {trigger && <Details title={movieTitle} />}
      </div>

      {trailerSug.length > 1 && (
        <div className="sugchild">
          {filter.map((sug, index) => {
            return (
              <ReactPlayer
                key={index}
                url={sug}
                controls={true}
                playing={false}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MovieSearchLib;
