import React, { useEffect } from "react";

function Suggestion(props) {
  const API_KEY = import.meta.env.VITE_My_API_KEY;
  const trailerSearch = async (title) => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${title}`
      );

      const data = await res.json();
      const IDs = data.results.map((movie) => movie.id);
      console.log(IDs);
    } catch (err) {
      console.error(err);
    }
  };
  const handleClick = () => {
    trailerSearch(props.Movies);
  };
  return (
    <div>
      <button onClick={handleClick}>Suggestions</button>
    </div>
  );
}

export default Suggestion;
