import React, { useEffect, useRef, useState } from "react";
import "./Meme.css";
import html2canvas from "html2canvas";
function Meme() {
  const [toptext, setToptext] = useState("");
  const [bottomtext, setBottomtext] = useState("");
  const [error, setError] = useState("");
  const [memes, setMemes] = useState([]);
  const [memeimg, setMemeImg] = useState("");
  const [loading, setLoading] = useState(false);
  const memeContainerRef = useRef(null);

  useEffect(() => {
    const fetchMemes = async () => {
      try {
        const res = await fetch("https://api.imgflip.com/get_memes");
        const data = await res.json();
        const upload = data.data.memes;
        setMemes(upload);
        setError("");
        console.log(data.data.memes);
      } catch (err) {
        console.error(err);
        setError("failed to fetch Memes");
      }
    };
    fetchMemes();
  }, []);

  const handleSubmit = (e) => {
    setLoading(true);
    setMemeImg("");
    e.preventDefault();
    const randomIndex = Math.floor(Math.random() * memes.length);
    const randomlyselectedmeme = memes[randomIndex]?.url;
    console.log(randomlyselectedmeme);
    setTimeout(() => {
      setMemeImg(randomlyselectedmeme);
      setLoading(false);
    }, 3000);
  };

  const handleDownload = async () => {
    try {
      const memeElement = memeContainerRef.current;
      console.log(memeElement);
      if (!memeElement) {
        setError("Meme element not found.");
        return;
      }
      const memeImage = memeElement.querySelector("img");
      console.log(memeImage);
      if (memeImage && !memeImage.complete) {
        memeImage.onload = () => downloadMeme(memeElement); // Wait for the image to load
        return;
      }

      downloadMeme(memeElement);
    } catch (err) {
      setError("failed to Download");
    }
  };
  const downloadMeme = async (memeElement) => {
    try {
      const canvas = await html2canvas(memeElement, {
        useCORS: true, // To handle cross-origin images
      });
      const link = document.createElement("a");
      link.download = "meme.png";
      link.href = canvas.toDataURL();
      link.click();
      setError("");
    } catch (err) {
      setError("Failed to download meme.");
    }
  };
  return (
    <div className="meme-container">
      <h3>Meme Generator</h3>
      <form onSubmit={handleSubmit}>
        <label htmlFor="toptext">Top Text</label>
        <input
          name="toptext"
          value={toptext}
          onChange={(e) => setToptext(e.target.value)}
          placeholder="Enter the text for top part"
        />
        <label htmlFor="bottomtext">Bottom Text</label>
        <input
          name="bottomtext"
          value={bottomtext}
          onChange={(e) => setBottomtext(e.target.value)}
          placeholder="Enter the text for bottom part"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading" : "Generate"}
        </button>
      </form>
      <div>
        {loading && <div className="spinner"></div>}
        {error && <h3 className="error-message">{error}</h3>}
        {memeimg && (
          <>
            <div ref={memeContainerRef} className="meme-img">
              <img
                src={memeimg}
                alt="meme"
                style={{ width: "100%", maxWidth: "500px" }}
              />
              {toptext && <h2 className="meme-text top-text">{toptext}</h2>}
              {bottomtext && (
                <h2 className="meme-text bottom-text">{bottomtext}</h2>
              )}
            </div>
            <button onClick={handleDownload}>Download</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Meme;
