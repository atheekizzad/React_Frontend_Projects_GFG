import React from "react";
import "./FavouritesShow.css";
function FavouritesShow(props) {
  const favouites = props.favouites;

  return (
    <div className="favourites-container">
      <h3 className="favourites-title">Your Favourites</h3>
      <ul className="favourites-list">
        {favouites.map((x, index) => {
          return (
            <li key={index} className="favourite-item">
              {x}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default FavouritesShow;
