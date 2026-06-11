import React, { useState } from "react";
import "./Input.css";

function Input() {
  const [item, setItem] = useState("");
  const [stores, setStore] = useState([]);
  const handleChange = (e) => {
    const a = e.target.value;
    setItem(a);
  };
  const handleClick = () => {
    setStore([...stores, item]);
    setItem("");
  };
  const deleteitem = (x) => {
    setStore(stores.filter((_, i) => i !== x));
  };
  const edititem = (x) => {
    const editing = prompt("edit here", stores[x]);
    const update = [...stores];
    update[x] = editing;
    setStore(update);
  };
  return (
    <div>
      <label htmlFor="to_do">Enter the Do Here</label>
      <input
        type="text"
        id="to_do"
        placeholder="Type Here"
        value={item}
        onChange={handleChange}
      ></input>
      <button onClick={handleClick}>Add</button>
      <ul>
        {stores.map((store, index) => (
          <li key={index}>
            <div className="text-container">{store}</div>
            <div className="button-container">
              <button onClick={() => deleteitem(index)}> Delete</button>{" "}
              <button onClick={() => edititem(index)}>Edit</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Input;
