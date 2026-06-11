import React from "react";

function Buttons(props) {
  return (
    <div>
      {props.pause == false && props.reset == false ? (
        <button onClick={props.handleStart}>Start</button>
      ) : (
        <>
          <button onClick={props.handleReset}>Reset</button>
          {props.pause == false ? (
            <button onClick={props.handlePause}>Pause</button>
          ) : (
            <button onClick={props.handlePause2}>Resume</button>
          )}
          <button onClick={props.handleLap}>Lap</button>
        </>
      )}
    </div>
  );
}

export default Buttons;
