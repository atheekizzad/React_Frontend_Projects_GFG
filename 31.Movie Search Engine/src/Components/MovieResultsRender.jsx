import React from "react";
import { Link } from "react-router-dom";
import "./MovieResultsRender.css";
function MovieResultsRender(props) {
  return (
    <div className="movie-card">
      <img src={props.movie.Poster} alt="preview not available" />
      <div className="details">
        <h2>{props.movie.Title}</h2>
        <h3>{props.movie.Type}</h3>
        <h3>{props.movie.Year}</h3>
        <h2>
          <Link to={`/details/${props.movie.imdbID}`}>More Details</Link>
        </h2>
      </div>
    </div>
  );
}

export default MovieResultsRender;
