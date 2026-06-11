import React, { useEffect, useState } from "react";
import chroma from "chroma-js";
import namer from "color-namer";
import "./Name.css";
function NameChecker(props) {
  const [shade, setShade] = useState("");
  const [toast, setToast] = useState(false);
  const [hex, setHex] = useState("");
  useEffect(() => {
    try {
      if (props.rgb) {
        const hex = chroma(props.rgb).hex();
        const name = namer(hex).basic[0].name.toUpperCase();
        setShade(name);
        setToast(true);
        setHex(hex);
      }
    } catch (error) {
      console.error(error);
    }
  }, [props.rgb]);

  return (
    <div className={`toast ${toast ? "show" : ""}`}>
      <h3>{hex}</h3>
      <h3>{shade || "Unknown"}</h3>
      <h3>{props.rgb}</h3>
    </div>
  );
}

export default NameChecker;
