import React, { useEffect, useState } from "react";
import "./Pre.css";
function Previewer(props) {
  const [accessToken, setAccessToken] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [embedPlayer, setembedPlayer] = useState(null);

  const clientID = "00f49f3a78df45b48210d1bee6a61c22";
  const clientSecret = "d4ff5bf66ac54f979216cec6ff5f2ac0";

  async function getAccessToken() {
    try {
      const res = await fetch(
        "https://accounts.spotify.com/api/token",

        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${btoa(clientID + ":" + clientSecret)}`,
          },
          body: "grant_type=client_credentials",
        }
      );
      const data = await res.json();
      setAccessToken(data.access_token);
      console.log("Acces Token have been granted");
    } catch (err) {
      console.error(err);
      setErrors("failed");
    }
  }

  useEffect(() => {
    getAccessToken();
  }, []);

  const getSong = async (x) => {
    if (!accessToken) {
      setErrors("Acces token not available yet");
    } else {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.spotify.com/v1/search?q=${x}&type=track&limit=1`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const data = await res.json();
        console.log(data);
        if (data.tracks.items.length > 0) {
          const track = data.tracks.items[0];
          const trackID = track.id;
          console.log(track);
          const previewUrl = track.preview_url;
          const spotifyUrl = track.external_urls.spotify;
          if (previewUrl) {
            setPreview(previewUrl);
            setErrors("");
            setembedPlayer(null);
          } else if (spotifyUrl) {
            setErrors("");
            setPreview(null);
            setembedPlayer(
              <iframe
                src={`https://open.spotify.com/embed/track/${trackID}`} // Embed player using the track's ID
                width="300"
                height="80"
                allow="encrypted-media"
                title="Spotify Embed Player"
              ></iframe>
            );
          } else {
            setErrors("No previews Available");
          }
        } else {
          setErrors("no songs found");
        }
      } catch (err) {
        console.error(err);
        setErrors("failed to fetch");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="preview-container">
      <button onClick={() => getSong(props.name)} disabled={loading}>
        Preview
      </button>
      <div>
        {preview && (
          <audio controls>
            <source src={preview} type="audio/mpeg" />
          </audio>
        )}
      </div>
      {embedPlayer}

      <h3>{errors}</h3>
    </div>
  );
}

export default Previewer;
