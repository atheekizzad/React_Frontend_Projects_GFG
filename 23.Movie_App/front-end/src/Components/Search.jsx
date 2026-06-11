import React, { useState } from "react";

function Search(props) {
  const setmovietitle = props.setmovietitle;
  const Movietitle = props.Movietitle;
  const handleClick = props.handleClick;

  return (
    <div>
      <input
        type="text"
        placeholder="Enter the movie name"
        onChange={(e) => setmovietitle(e.target.value)}
        value={Movietitle}
      />
      <button onClick={handleClick}>Search</button>
    </div>
  );
}

export default Search;
