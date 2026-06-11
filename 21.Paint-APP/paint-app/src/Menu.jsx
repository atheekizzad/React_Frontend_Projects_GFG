import React from "react";

function Menu(props) {
  return (
    <div>
      <label htmlFor="color">Brush Color</label>
      <input
        type="color"
        id="color"
        value={props.lineColor}
        onChange={(e) => props.setLineColor(e.target.value)}
      />
      <label htmlFor="width">Brush Width</label>
      <input
        type="range"
        id="width"
        min="3"
        max="20"
        value={props.lineWidth}
        onChange={(e) => props.setLineWidth(Number(e.target.value))}
      />
      <label htmlFor="opacity">Brush Opacity</label>
      <input
        type="range"
        id="opacity"
        min="0"
        max="1"
        step="0.01"
        value={props.opacity}
        onChange={(e) => props.setOpacity(e.target.value)}
      />
      <button onClick={() => props.setisErasing(!props.isErasing)}>
        {props.isErasing ? "switch to brush" : "eraser"}
      </button>
      <button onClick={props.handleReset}>Reset</button>
      <button onClick={props.undo}>Undo</button>
      <button onClick={props.redo}>Redo</button>

      <a href={props.imageURL} download={`canvas.png`}>
        Download
      </a>
      <select
        value={props.tools}
        onChange={(e) => props.setTools(e.target.value)}
      >
        <option value="brush">Brush</option>
        <option value="line">Line</option>
        <option value="rect">Rectangle</option>
        <option value="circle">Circle</option>
      </select>
    </div>
  );
}

export default Menu;
