import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Trailer.css";
function Trailer(props) {
  const [details, setDetails] = useState();
  //const id = useParams(); id.id=?
  const { id } = useParams();
  const [videoId, setVideoId] = useState(null);
  const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

  const fetchDetails = async (id) => {
    const apiurl = `https://www.omdbapi.com/?apikey=a2526df0&i=${id}`;

    try {
      const res = await fetch(apiurl);
      if (!res.ok) {
        throw new Error("Failed to fetch");
      }

      const data = await res.json();
      setDetails(data);
      fetchTrailer(data.Title);
    } catch (err) {
      console.error(err);
    }
  };
  const fetchTrailer = async (movieTitle) => {
    const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
    console.log("YouTube API Key:", API_KEY);
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
          movieTitle + " trailer"
        )}&type=video&maxResults=1&key=${API_KEY}`
      );
      if (!res.ok) {
        throw new Error("failed to fetch the Trailer");
      }
      const data = await res.json();
      if (data.items.length > 0) {
        setVideoId(data.items[0].id.videoId);
      }
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchDetails(id);
  }, [id]);
  return (
    <div className="trailer-container">
      {details && (
        <>
          <img src={details.Poster} alt="Preview" className="trailer-poster" />
          <div className="details-list">
            <p>Actors : {details.Actors}</p>
            <p>imdb : {details.imdbRating}</p>
            <p>Director : {details.Director}</p>
            <p>Language :{details.Language}</p>
            <p>Country : {details.Country}</p>
            <p>Year : {details.Year}</p>
            <p>Writer : {details.Writer}</p>
            <p>Awards : {details.Awards}</p>
            <p>Genre : {details.Genre}</p>
            <p>Grade : {details.Rated}</p>
            <p className="trailer-plot">Plot : {details.Plot}</p>
            <iframe
              className="trailer-iframe"
              title="Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              src={`https://www.youtube.com/embed/${videoId}`}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default Trailer;
