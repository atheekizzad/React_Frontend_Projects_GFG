import React, { useState } from "react";

function AvatarGen() {
  const [avatartext, setAvatartext] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [selectedStyle, setselectedStyle] = useState("");
  const [selectedSeed, setselectedSeed] = useState(
    Math.floor(Math.random() * 1000)
  );

  const genAvatar = async (sprite, seed) => {
    try {
      const res = await fetch(
        `https://api.dicebear.com/9.x/${sprite}/svg?seed=${seed}`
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
      <h1>API Using Options</h1>
      <label htmlFor="avatar-style">Choose the Style</label>
      <select
        id="avatar-style"
        value={selectedStyle}
        onChange={(e) => setselectedStyle(e.target.value)}
      >
        <option value="avataaars">avataaars</option>
        <option value="bottts">bottts</option>
        <option value="identicon">identicon</option>
        <option value="personas">personas</option>
        <option value="pixel-art">pixel-art</option>
        <option value="lorelei">lorelei</option>
      </select>
      <input
        type="text"
        value={selectedSeed}
        onChange={(e) => setselectedSeed(e.target.value)}
      />
      <button onClick={() => genAvatar(selectedStyle, selectedSeed)}>
        Generate
      </button>
      {avatarUrl && (
        <img
          src={avatarUrl}
          alt="avatar"
          style={{ width: "100px", height: "100px" }}
        />
      )}
      <a href={avatarUrl} download="avatar.png">
        Download
      </a>
    </div>
  );
}

export default AvatarGen;
