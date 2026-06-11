import React, { useState } from "react";
import ReactPlayer from "react-player";
function MovieSeatchAPI() {
  const [trailerURL, setTrailerURL] = useState("");
  const [movie, setMovie] = useState("");
  const [alerts, setAlerts] = useState("");
  const [img, setIMG] = useState(null);
  const API_KEY = import.meta.env.VITE_My_API_KEY;

  const trailerSearch = async (title) => {
    setTrailerURL("");
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${title}`
      );

      const data = await res.json();
      const ID = data.results[0].id;
      const poster = data.results[0].poster_path;
      setIMG(` https://image.tmdb.org/t/p/w500/${poster}`);

      if (ID) {
        const vdores = await fetch(
          `https://api.themoviedb.org/3/movie/${ID}/videos?api_key=${API_KEY}`
        );
        const vdodata = await vdores.json();
        const urlkey = vdodata.results[0].key;
        setTrailerURL(`https://www.youtube.com/embed/${urlkey}`);
      }
    } catch (err) {
      console.error(err);
      setAlerts("Fetching Failed");
    }
  };

  const handleClick = () => {
    if (!movie) {
      setAlerts("Please Enter the Movie Name");
    } else {
      trailerSearch(movie);
      setAlerts("");
    }
  };

  return (
    <div>
      <label htmlFor="name">Enter the Movie</label>
      <input
        id="name"
        type="text"
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
      />

      <button onClick={handleClick}>Search</button>
      <div>{alerts && <h3>{alerts}</h3>}</div>
      {trailerURL && (
        <>
          {" "}
          <img
            src={img}
            alt="image"
            style={{
              marginTop: "10px",
              width: "100%",
              maxWidth: "500px",
              height: "auto",
            }}
          />
          <iframe
            width="100%"
            height="315"
            src={trailerURL}
            title="Movie Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </>
      )}
    </div>
  );
}

export default MovieSeatchAPI;
