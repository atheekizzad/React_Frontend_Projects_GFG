import React from "react";

function Colorbox(props) {
  const boxStyle = {
    backgroundColor: props.color,
    width: "200px",
    height: "200px",
    margin: "10px",
    display: "inline-block",
    borderRadius: "10px",
  };

  return <div style={boxStyle}></div>;
}

export default Colorbox;
