import { useEffect, useState } from "react";
import "./App.css";
import { createFFmpeg, fetchFile } from "@ffmpeg/ffmpeg";

const ffmpeg = createFFmpeg({ log: true });

function App() {
  const [video, setVideo] = useState(null);
  const [url, setUrl] = useState(null);
  const [ready, setReady] = useState(false);
  const [gif, setGif] = useState(null);
  const [converting, setConverting] = useState(false);
  const [alert, setAlert] = useState("");
  const [mp3, setMp3] = useState(null);
  const [trimmed, setTrimmed] = useState(null);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(5);
  const [trimReady, setTrimready] = useState(false);

  const handleChange = (e) => {
    setUrl("");
    setMp3("");
    const file = e.target.files[0];
    if (file.type !== "video/mp4") {
      setAlert("Please Upload Suitable Video or mp4 file");
      return;
    }
    setVideo(file);
    const tempurl = URL.createObjectURL(file);
    setUrl(tempurl);
    console.log(tempurl);
    setGif(null);
    setAlert("");
  };
  const loadffmpeg = async () => {
    try {
      await ffmpeg.load();
      setReady(true);
    } catch (err) {
      setAlert("failed to Load ffmpeg");
    }
  };
  useEffect(() => {
    loadffmpeg();
  }, []);

  const handleclick = async () => {
    if (!ready) {
      return alert("ffmpeg not ready");
    }
    try {
      setConverting(true);
      ffmpeg.FS("writeFile", "input.mp4", await fetchFile(video));
      await ffmpeg.run(
        "-i",
        "input.mp4",
        "-t",
        "5.5",
        "-ss",
        "2.0",
        "-f",
        "gif",
        "out.gif"
      );
      const data = ffmpeg.FS("readFile", "out.gif");
      const gifurl = URL.createObjectURL(
        new Blob([data.buffer], { type: "image/gif" })
      );
      setGif(gifurl);
    } catch (err) {
      setAlert("failed to convert");
    } finally {
      setConverting(false);
    }
  };
  const handleAudio = async () => {
    try {
      setConverting(true);
      ffmpeg.FS("writeFile", "input.mp4", await fetchFile(video));
      await ffmpeg.run("-i", "input.mp4", "output.mp3");
      const data = ffmpeg.FS("readFile", "output.mp3");
      const mp3Url = URL.createObjectURL(
        new Blob([data.buffer], { type: "audio/mpeg" })
      );
      setMp3(mp3Url);
    } catch (err) {
      console.log(err);
    } finally {
      setConverting(false);
    }
  };

  const handleTrim = async () => {
    if (!ready) return setAlert("ffmpeg not loaded yet");
    setConverting(true);
    setTrimmed("");
    setAlert("");
    setTrimready(true);
  };

  const handleTriminitiate = async () => {
    try {
      setConverting(true);
      setTrimmed("");
      setAlert("");
      setTrimready(true);
      const duration = parseInt(end) - parseInt(start);
      ffmpeg.FS("writeFile", "input.mp4", await fetchFile(video));
      await ffmpeg.run(
        "-i",
        "input.mp4",
        "-ss",
        start.toString(),
        "-t",
        duration.toString(),
        "trimmed.mp4"
      );
      const data = ffmpeg.FS("readFile", "trimmed.mp4");
      const trimmedURL = URL.createObjectURL(
        new Blob([data.buffer], {
          type: "video/mp4",
        })
      );
      setTrimmed(trimmedURL);
    } catch (err) {
      console.log(err);
    } finally {
      setConverting(false);
      setTrimready(false);
    }
  };
  return (
    <div className="App">
      <input type="file" accept="video/mp4" onChange={handleChange} />
      {alert && <div className="alert">{alert}</div>}{" "}
      {url && (
        <>
          <button onClick={handleclick} disabled={converting}>
            Convert to GIF
          </button>
          <button onClick={handleAudio} disabled={converting}>
            Convert to mp3
          </button>
          <button onClick={handleTrim} disabled={converting}>
            Trim
          </button>
        </>
      )}
      <div className="preview-container">
        {url && (
          <video key={url} width="480" height="600" controls autoPlay>
            <source src={url} type="video/mp4" />
          </video>
        )}
        {converting && <h2>converting...</h2>}
        {gif && (
          <>
            <img src={gif} width="480" height="600" alt="convertedGif" />

            <a href={gif} download="converter.gif">
              <button>Download</button>
            </a>
          </>
        )}
        {mp3 && (
          <>
            <audio controls>
              <source src={mp3} type="audio/mpeg"></source>
            </audio>
            <a href={mp3} download="converter.mp3">
              <button>Download</button>
            </a>
          </>
        )}
        {trimReady && (
          <>
            <input value={start} onChange={(e) => setStart(e.target.value)} />
            <input value={end} onChange={(e) => setEnd(e.target.value)} />
            <button onClick={handleTriminitiate}>Start Trim</button>
          </>
        )}
        {trimmed && (
          <>
            <video key={trimmed} width="480" height="600" controls autoPlay>
              <source src={trimmed} type="video/mp4" />
            </video>
            <a href={trimmed} download="trimmed.mp4">
              <button>Download</button>
            </a>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
