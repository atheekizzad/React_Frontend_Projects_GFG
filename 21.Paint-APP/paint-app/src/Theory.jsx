import React, { useEffect, useRef } from "react";

function Theory() {
  const canvasRef = useRef();
  const canvasRef2 = useRef();
  const canvasRef3 = useRef();
  const canvasRef4 = useRef();

  const workingRectangle = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "blue";
    ctx.fillRect(50, 30, 100, 50);
  };
  const workingCircle = () => {
    const ctx = canvasRef2.current.getContext("2d");
    ctx.beginPath();
    ctx.arc(100, 50, 40, 0, 2 * Math.PI);
    ctx.fillStyle = "orange";
    ctx.fill();
  };
  const line = () => {
    const ctx = canvasRef3.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(80, 40);
    ctx.lineTo(190, 90);
    ctx.strokeStyle = "red";
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  const text = () => {
    const ctx = canvasRef4.current.getContext("2d");
    ctx.font = "20px Arial";
    ctx.fillStyle = "purple";
    ctx.fillText("Hello Chennai", 80, 80);
  };
  useEffect(() => {
    workingRectangle();
    workingCircle();
    line();
    text();
  }, []);
  return (
    <div>
      <canvas
        ref={canvasRef4}
        width={600}
        height={300}
        style={{ border: "1px solid #000" }}
      ></canvas>
      <canvas
        ref={canvasRef3}
        width={600}
        height={300}
        style={{ border: "1px solid #000" }}
      ></canvas>
      <canvas
        ref={canvasRef2}
        width={600}
        height={300}
        style={{ border: "1px solid #000" }}
      ></canvas>
      <canvas
        ref={canvasRef}
        width={600}
        height={300}
        style={{ border: "1px solid #000" }}
      ></canvas>
    </div>
  );
}

export default Theory;
