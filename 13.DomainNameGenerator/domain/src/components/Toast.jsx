import React from "react";
import "./Toast.css";
function Toast(props) {
  return (
    <div className="toast-container">
      {props.copy && (
        <h3 className="toast-message copied-message">{props.copy}</h3>
      )}
      {props.addtofav && (
        <h3 className="toast-message added-message">{props.addtofav}</h3>
      )}
    </div>
  );
}

export default Toast;
