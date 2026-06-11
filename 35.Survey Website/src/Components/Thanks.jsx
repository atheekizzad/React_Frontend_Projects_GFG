import React from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/Thanks.css";
function Thanks() {
  const navigate = useNavigate(null);
  const handleClick = () => {
    navigate("/about_Us");
  };
  const handleClickMenu = () => {
    navigate("/");
  };
  return (
    <div className="thanks-container">
      <div className="thanks-card">
        <h2>Thank You for Your Response!</h2>
        <p>You may now close this tab or explore more options below.</p>
        <div className="thanks-buttons">
          <button onClick={handleClick}>About Us</button>
          <button onClick={handleClickMenu}>Main Menu</button>
        </div>
      </div>
    </div>
  );
}

export default Thanks;
