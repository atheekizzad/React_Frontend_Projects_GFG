import React, { useState } from "react";
import "./NameCard.css";
import Toast from "./Toast";
function NameCard(props) {
  const [copied, setCopied] = useState(false);
  const [added, setadded] = useState(false);
  const servicePurchase =
    "https://www.namecheap.com/domains/registration/results/?domain=";

  const handleCopy = () => {
    navigator.clipboard.writeText(props.content);
    setCopied(true);
    setTimeout(() => setCopied(""), 2000);
  };
  const handleFav = (x) => {
    if (!props.favourite.includes(x)) {
      props.setFavourited([...props.favourite, x]);
    }
    setadded(true);
  };
  return (
    <>
      <div className="card-link">
        <a
          target="_blank"
          className="result-name"
          href={`${servicePurchase}${props.content}`}
        >
          <div>{props.content}</div>
        </a>
        <div className="result-name-card">
          <div className="button-container">
            <button className="copybutton" onClick={handleCopy}>
              Copy
            </button>
            <button
              className="favourite"
              onClick={() => handleFav(props.content)}
            >
              Add
            </button>
          </div>
        </div>
      </div>
      <Toast
        copy={copied ? "Copied" : ""}
        addtofav={added ? "added to favouites" : ""}
      ></Toast>
    </>
  );
}

export default NameCard;
