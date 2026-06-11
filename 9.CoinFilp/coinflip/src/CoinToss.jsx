import React from "react";
import Cointask from "./Cointask";
import { useState } from "react";

function CoinToss() {
  const prob = ["head", "tail"];
  const [show, setShow] = useState("head");
  const [tossing, setTossing] = useState(false);

  const handleClick = () => {
    setTossing(true);
    setTimeout(() => {
      const tossed = Math.floor(Math.random() * prob.length);
      setShow(prob[tossed]);
      setTossing(false);
    }, 2000);
  };
  return (
    <div>
      <Cointask side={show} rotate={tossing}></Cointask>
      <button onClick={handleClick} disabled={tossing}>
        {tossing ? "Tossing" : "click to toss"}
      </button>
    </div>
  );
}

export default CoinToss;
