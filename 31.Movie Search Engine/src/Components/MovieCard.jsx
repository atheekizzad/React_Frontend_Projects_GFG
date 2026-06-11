import React, { useEffect, useRef, useState } from "react";
import MovieResultsRender from "./MovieResultsRender";
import "./MovieCard.css";
const API_URL = "https://omdbapi.com?apikey=fe2f6c44";

function MovieCard() {
  const [movies, setMovies] = useState([]);
  const [keyWord, setKeyWord] = useState("");
  const inputRef = useRef(null);

  const handleClick = async (title) => {
    if (!title) {
      return;
    }
    try {
      const res = await fetch(`${API_URL}&s=${title}`);
      if (!res.ok) {
        throw new Error("failed to fetch");
      }
      const data = await res.json();
      setMovies(data.Search);
    } catch (err) {
      console.error(err);
    }
    inputRef.current.focus();
  };

  useEffect(() => {
    handleClick("SpiderMan");
  }, []);
  return (
    <div className="main">
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        React Movie Search Engine with omdb API
      </h1>
      <div className="search-bar">
        <input
          ref={inputRef}
          type="text"
          value={keyWord}
          placeholder="Enter the Movie name"
          onChange={(e) => setKeyWord(e.target.value)}
        />
        <button onClick={() => handleClick(keyWord)}>🔍</button>
      </div>

      <div className="movie-list-container">
        {movies.length > 0 ? (
          movies.map((movie, index) => (
            <MovieResultsRender key={movie.imdbID} movie={movie} />
          ))
        ) : (
          <h2>No Movies Found</h2>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
