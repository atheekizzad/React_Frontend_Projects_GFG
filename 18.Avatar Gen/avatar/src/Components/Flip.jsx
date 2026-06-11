import React, { useState } from "react";
import "./Flip.css";
function Flip() {
  const [avatartext, setAvatartext] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [selectedStyle, setselectedStyle] = useState("");
  const [flip, setflip] = useState(true);
  const [file, setFile] = useState("svg");

  const genAvatars = async (sprite, status) => {
    try {
      const res = await fetch(
        `https://api.dicebear.com/9.x/${sprite}/svg?flip=${status}`
      );

      const data = await res.text();
      setAvatartext(data);
      setAvatarUrl(
        `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(data)))}`
      );
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div>
      {" "}
      <h1>API Using Options</h1>
      <label htmlFor="avatar-style">Choose the Style</label>
      <select
        id="avatar-style"
        value={selectedStyle}
        onChange={(e) => setselectedStyle(e.target.value)}
      >
        <option value="avataaars">avataaars</option>
        <option value="bottts">bottts</option>
        <option value="personas">personas</option>
        <option value="pixel-art">pixel-art</option>
        <option value="lorelei">lorelei</option>
      </select>
      <label htmlFor="avatar-flip">Choose the flip status</label>
      <select
        id="avatar-flip"
        value={flip}
        onChange={(e) => setflip(e.target.value)}
      >
        <option value="true">True</option>
        <option value="false">False</option>
      </select>
      <button onClick={() => genAvatars(selectedStyle, flip)}>Generate</button>
      {avatarUrl && (
        <img
          src={avatarUrl}
          alt="avatar"
          style={{ width: "100px", height: "100px" }}
        />
      )}
      <a href={avatarUrl} download={`avatar.svg`}>
        Download
      </a>
    </div>
  );
}

export default Flip;
