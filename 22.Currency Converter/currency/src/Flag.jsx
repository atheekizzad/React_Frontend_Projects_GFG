import React from "react";
import WorldFlag from "react-world-flags";
function Flag(props) {
  return (
    <div>
      <WorldFlag
        code={props.name}
        style={{ width: 80, height: 35, marginRight: 8 }}
      ></WorldFlag>
    </div>
  );
}

export default Flag;
