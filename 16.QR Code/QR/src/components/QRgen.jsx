import React, { useState } from "react";
import colornames from "colornames";
import "./QRgen.css";
function QRgen() {
  const [qr, setQr] = useState("");
  const [name, setName] = useState("");
  const [dim, setDim] = useState("400");
  const [BGColor, setBGColor] = useState("");
  const [FGColor, setFGColor] = useState("");
  const [alert, setAlert] = useState("");
  const [hexC, sethexC] = useState("");
  const [hexfg, sethexfg] = useState("");

  const qrfetch = async (word, size, bgColor, fgColor) => {
    try {
      const res = await fetch(
        `https://api.qrserver.com/v1/create-qr-code/?data=${word}&size=${size}x${size}&bgcolor=${bgColor}&color=${fgColor}`
      );
      if (!res.ok) {
        throw new Error("Fetched failed");
      } else {
        const data = await res.blob();
        const imgUrl = URL.createObjectURL(data);
        setQr(imgUrl);
      }
    } catch (err) {
      console.error(`Error :${err}`);
    }
  };

  const handleChangeBG = (e) => {
    const news = e.target.value;
    setBGColor(news);
    const shade = colornames(news);
    if (shade) {
      sethexC(shade.slice(1));
    } else {
      sethexC("");
    }
  };
  const handleChangeFG = (e) => {
    const news = e.target.value;
    setFGColor(news);
    const shade = colornames(news);
    if (shade) {
      sethexfg(shade.slice(1));
    } else {
      sethexfg("");
    }
  };

  const handleClick = () => {
    if (!name || !dim || !BGColor) {
      setAlert("Fill out All the Fields");
      return;
    } else if (!hexC || !hexfg) {
      setAlert("Hex code not valid");
    } else {
      setAlert("");
      qrfetch(name, dim, hexC, hexfg);
    }
  };

  return (
    <div className="container">
      <label htmlFor="name">Enter the Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label htmlFor="size">Enter the Size (V)</label>
      <input
        type="Number"
        value={dim}
        onChange={(e) => setDim(e.target.value)}
        min="1"
      />

      <label htmlFor="bgColor">Enter the BG Color</label>
      <input type="text" value={BGColor} onChange={handleChangeBG} />

      <label htmlFor="fgColor">Enter the FG Color</label>
      <input type="text" value={FGColor} onChange={handleChangeFG} />

      <button onClick={handleClick}>Generate</button>
      {alert && <h3>{alert}</h3>}
      {qr && (
        <div>
          <img src={qr} alt="QR Code" />
          <a href={qr} download="QRgen.png">
            Download
          </a>
        </div>
      )}
    </div>
  );
}

export default QRgen;
