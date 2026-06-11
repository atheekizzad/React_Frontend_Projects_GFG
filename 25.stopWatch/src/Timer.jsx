import React from "react";

function Timer(props) {
  const formatTime = (time) => {
    const hrs = `0${Math.floor(time / 3600)}`.slice(-2);
    const mns = `0${Math.floor((time % 3600) / 60)}`.slice(-2);
    const secnd = `0${Math.floor(time % 60)}`.slice(-2);
    return `${hrs}:${mns}:${secnd}`;
  };
  return <div className="timer">{formatTime(props.timer)}</div>;
}

export default Timer;
