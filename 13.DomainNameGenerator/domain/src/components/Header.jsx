import React from "react";
import "./Header.css";
function Header(props) {
  const position = props.position;
  return (
    <div className="header-container">
      <h3>{props.header}</h3>
    </div>
  );
}

export default Header;
