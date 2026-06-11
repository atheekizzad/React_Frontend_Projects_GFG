import React, { useEffect, useState } from "react";
import Colorbox from "./Colorbox";
import "./Generate.css";
import NameChecker from "./NameChecker";
function GenearteCol() {
  const [colors, setColors] = useState([]);
  const [num, setNum] = useState(18);
  const [namergb, setNamergb] = useState("");

  const colorGenratorRGB = () => {
    const red = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const gencolor = `rgb(${red},${green},${blue})`;

    return gencolor;
  };

  const colorupdate = (numb) => {
    const newcolors = [];
    for (let i = 0; i < numb; i++) {
      newcolors.push(colorGenratorRGB());
    }
    setColors(newcolors);
  };
  useEffect(() => {
    if (num > 0) {
      colorupdate(num);
    }
  }, [num]);

  const handleClick = (index) => {
    setColors((prevColors) => {
      const newarray = [...prevColors];
      let newcolor;
      do {
        newcolor = colorGenratorRGB();
      } while (newcolor === newarray[index]);
      newarray[index] = newcolor;
      return newarray;
    });
  };
  return (
    <div>
      <h1>Color Box App</h1>
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(Number(e.target.value))}
        min="1"
      />
      <div className="color-box-container">
        {colors.map((color, index) => {
          return (
            <div key={index}>
              <button
                key={index}
                onClick={() => handleClick(index)}
                onMouseEnter={() => setNamergb(color)}
                onMouseLeave={() => setNamergb(null)}
              >
                <Colorbox color={color}></Colorbox>
                {namergb === color && <NameChecker rgb={namergb}></NameChecker>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default GenearteCol;
