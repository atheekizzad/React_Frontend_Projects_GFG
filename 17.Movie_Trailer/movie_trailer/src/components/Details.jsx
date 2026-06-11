import React, { useEffect, useState } from "react";
import "./Details.css";
function Details(props) {
  const [Img, setImg] = useState(null);
  const [details, setDetails] = useState("");
  const API_KEY = import.meta.env.VITE_My_API_KEY;
  const title = props.title;

  const fetchDetails = async (title) => {
    if (!title) {
      return;
    }
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${title}`
      );
      const data = await res.json();
      console.log(data);
      const poster = data.results[0].poster_path;
      setImg(`https://image.tmdb.org/t/p/w500/${poster}`);
      const overView = data.results[0].overview;
      setDetails(overView);
    } catch (err) {
      console.error(err);
    }
  };
  const handleClick = () => {
    fetchDetails(title);
  };
  return (
    <div className="details-container">
      <button onClick={handleClick} className="details-button">
        Load Preview
      </button>
      {details && <h3 className="movie-overview">{details}</h3>}
      {Img && <img className="movie-poster" src={Img} alt="Poster" />}
    </div>
  );
}

export default Details;
