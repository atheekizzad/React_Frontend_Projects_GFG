import React, { useState, useEffect } from "react";
import Timer from "./Timer";
import Buttons from "./Buttons";
import "./Stopwatch.css";

function Stopwatch() {
  const [timer, setTimer] = useState(0);
  const [start, setStart] = useState(false);
  const [pause, setPause] = useState(false);
  const [reset, setReset] = useState(false);
  const [laps, setlaps] = useState([]);

  useEffect(() => {
    if (start === true && pause === false) {
      const time = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(time);
    }
  }, [start, pause]);

  const handleStart = () => {
    setStart(true);
    setPause(false);
    setReset(true);
  };
  const handlePause = () => {
    setStart(false);
    setPause(true);
    setReset(true);
  };
  const handleReset = () => {
    setTimer(0);
    setStart(false);
    setPause(false);
    setReset(false);
    setlaps([]);
  };
  const handlePause2 = () => {
    setStart(true);
    setPause(false);
  };
  const handleLap = () => {
    setlaps((prev) => [...prev, timer]);
  };
  return (
    <div className="stopwatch-container">
      <div className="timer">
        <Timer timer={timer}></Timer>
      </div>

      <div className="buttons">
        <Buttons
          handleStart={handleStart}
          handlePause={handlePause}
          handlePause2={handlePause2}
          handleReset={handleReset}
          start={start}
          pause={pause}
          reset={reset}
          handleLap={handleLap}
        ></Buttons>
      </div>

      <table>
        <thead>
          <tr>
            <th>Lap</th>
            <th>Lap times</th>
            <th>Overall time</th>
          </tr>
        </thead>
        <tbody>
          {laps.map((lap, index) => {
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td> {laps[index] - (index === 0 ? 0 : laps[index - 1])}</td>
                <td>{lap}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Stopwatch;
