import React from "react";
import "../Css/Search.css";
function Search(props) {
  return (
    <div className="search-container">
      <input
        type="text"
        value={props.searched}
        onChange={props.handleSearchChange}
        placeholder="Search products..."
      />
    </div>
  );
}

export default Search;
