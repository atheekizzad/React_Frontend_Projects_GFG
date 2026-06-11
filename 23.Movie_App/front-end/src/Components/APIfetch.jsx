import React, { useEffect, useState } from "react";
import Search from "./Search";
import "./Apifetch.css";
function APIfetch() {
  const [details, setDetails] = useState([]);
  const [Movietitle, setmovietitle] = useState("");
  const [det, setDet] = useState();
  const [showtrailer, setShowTrailer] = useState(false);
  const fetchS = async (title) => {
    const apiurl = `https://www.omdbapi.com/?apikey=a2526df0&s=${title}`;

    try {
      const res = await fetch(apiurl);
      const data = await res.json();
      if (data.Response == "True") {
        setDetails(data.Search);
      } else {
        setDetails([]);
      }
    } catch (err) {
      console.error(err);
    }
  };
  const fetchi = async (ids) => {
    const apiurl = `https://www.omdbapi.com/?apikey=a2526df0&i=${ids}`;

    try {
      const res = await fetch(apiurl);
      const data2 = await res.json();
      setDet(data2);
      console.log(data2);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClick = () => {
    fetchS(Movietitle);
  };
  const handleid = (movieid) => {
    fetchi(movieid);
  };

  return (
    <div className="container">
      <div className="search-box">
        {" "}
        <Search
          setmovietitle={setmovietitle}
          Movietitle={Movietitle}
          handleClick={handleClick}
        />
      </div>

      <div className="movie-list">
        {details.map((movie, index) => {
          return (
            <div key={index} className="movie-item">
              <h3>{movie.Title}</h3>
              <img
                className="movie-poster"
                src={movie.Poster}
                alt={movie.Title}
                width={150}
                onClick={() => handleid(movie.imdbID)}
              />
              <div>
                {det && det.imdbID === movie.imdbID && (
                  <div className="movie-details">
                    <p>{det.Plot}</p>
                    <p>{det.Actors}</p>
                    <p>{det.imdbRating}</p>
                    <p>{det.Director}</p>
                    <button onClick={() => setShowTrailer(true)}>
                      watch trailer
                    </button>
                    {showtrailer && (
                      <div>
                        <iframe
                          width="100%"
                          height="315"
                          src={`https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
                            det.Title + " trailer"
                          )}`}
                          title="Movie Trailer"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default APIfetch;
