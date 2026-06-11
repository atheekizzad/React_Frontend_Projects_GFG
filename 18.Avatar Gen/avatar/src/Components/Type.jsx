import React, { useState } from "react";

function Type() {
  const [avatartext, setAvatartext] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [selectedStyle, setselectedStyle] = useState("");
  const [file, setFile] = useState("svg");

  const genAvatars = async (sprite, type) => {
    try {
      const res = await fetch(`https://api.dicebear.com/9.x/${sprite}/${type}`);

      if (type === "svg") {
        const data = await res.text();
        setAvatartext(data);
        setAvatarUrl(
          `data:image/${type};base64,${btoa(
            unescape(encodeURIComponent(data))
          )}`
        );
      } else {
        const data = await res.blob();
        const Imgurl = URL.createObjectURL(data);
        setAvatarUrl(Imgurl);
      }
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
      <button onClick={() => genAvatars(selectedStyle, file)}>Generate</button>
      {avatarUrl && (
        <img
          src={avatarUrl}
          alt="avatar"
          style={{ width: "100px", height: "100px" }}
        />
      )}
      <label htmlFor="avatar-file">Choose the file type</label>
      <select
        id="avatar-file"
        value={file}
        onChange={(e) => setFile(e.target.value)}
      >
        <option value="png">PNG</option>
        <option value="svg">SVG</option>
        <option value="jpg">JPG</option>
        <option value="webp">WEBP</option>
        <option value="avif">AVIF</option>
      </select>
      <a href={avatarUrl} download={`avatar.${file}`}>
        Download
      </a>
    </div>
  );
}

export default Type;
