import React from "react";
import Head from "./Head.png";
import Tail from "./Tail.png";
import "./Cointask.css";
function Cointask(props) {
  const flipsresults = {
    head: Head,
    tail: Tail,
  };
  return (
    <div>
      <img
        src={flipsresults[props.side]}
        className={`${props.rotate ? "rotate" : ""}`}
        style={{
          "--final-rotation": props.side === "head" ? "0deg" : "180deg",
        }}
      ></img>
    </div>
  );
}

export default Cointask;
