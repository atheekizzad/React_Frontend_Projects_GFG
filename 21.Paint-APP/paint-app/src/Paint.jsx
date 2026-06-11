import React, { useRef, useState } from "react";
import Menu from "./Menu";

function Paint() {
  const canvasRef = useRef();
  const [isdrawing, setIsdrawing] = useState(false);
  const [lineColor, setLineColor] = useState("green");
  const [lineWidth, setLineWidth] = useState(3);
  const [opacity, setOpacity] = useState(1);
  const [lastPosition, setLastPosition] = useState({ x: 0, y: 0 });
  const [isErasing, setisErasing] = useState(false);
  const [imageurl, setImageURl] = useState("");
  const [tools, setTools] = useState("brush");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const getCanvasContext = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = isErasing ? "#ffffff" : lineColor;
    ctx.globalAlpha = opacity;
    return ctx;
  };

  const getmouseposition = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };
  const StartDrawing = (e) => {
    setIsdrawing(true);
    setLastPosition(getmouseposition(e));
  };

  const drawing = (e) => {
    if (!isdrawing) return;
    if (tools === "brush") {
      const ctx = getCanvasContext();
      const { x, y } = getmouseposition(e);
      ctx.beginPath();
      ctx.moveTo(lastPosition.x, lastPosition.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      setLastPosition({ x, y });
    }
  };
  const endDrawing = (e) => {
    if (!isdrawing) {
      return;
    } else if (tools === "line") {
      const ctx = getCanvasContext();
      const mousepose = getmouseposition(e);
      ctx.beginPath();
      ctx.moveTo(lastPosition.x, lastPosition.y);
      ctx.lineTo(mousepose.x, mousepose.y);
      ctx.stroke();
    } else if (tools === "rect") {
      const ctx = getCanvasContext();
      const mousepose = getmouseposition(e);
      ctx.strokeRect(
        lastPosition.x,
        lastPosition.y,
        mousepose.x - lastPosition.x,
        mousepose.y - lastPosition.y
      );
    } else if (tools === "circle") {
      const ctx = getCanvasContext();
      const mousepose = getmouseposition(e);
      const radius = Math.sqrt(
        Math.pow(mousepose.x - lastPosition.x, 2) +
          Math.pow(mousepose.y - lastPosition.y, 2)
      );
      ctx.beginPath();
      ctx.arc(lastPosition.x, lastPosition.y, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    setIsdrawing(false);
    handledownload();
    handleSaveHistory();
  };

  const handleReset = () => {
    const canvas = canvasRef.current;
    const ctx = getCanvasContext();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  const handledownload = () => {
    const canvas = canvasRef.current;
    const imageURL = canvas.toDataURL("image/png");
    setImageURl(imageURL);
  };

  const handleSaveHistory = () => {
    const canvas = canvasRef.current;
    const imageURL = canvas.toDataURL("image/png");
    setHistory((prev) => {
      const newhistory = [...prev.slice(0, historyIndex + 1), imageURL];
      setHistoryIndex(newhistory.length - 1);
      return newhistory;
    });
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.src = history[historyIndex - 1];
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
      };
    }
  };
  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.src = history[historyIndex + 1];
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
      };
    }
  };
  return (
    <div>
      <canvas
        ref={canvasRef}
        onMouseDown={StartDrawing}
        onMouseMove={drawing}
        onMouseUp={endDrawing}
        width={`1028px`}
        height={`720px`}
        style={{ border: "10px solid #000", margin: "200px" }}
      ></canvas>
      <Menu
        lineColor={lineColor}
        setLineColor={setLineColor}
        lineWidth={lineWidth}
        setLineWidth={setLineWidth}
        opacity={opacity}
        setOpacity={setOpacity}
        isErasing={isErasing}
        setisErasing={setisErasing}
        handleReset={handleReset}
        imageURL={imageurl}
        undo={handleUndo}
        redo={handleRedo}
        tools={tools}
        setTools={setTools}
      />
    </div>
  );
}

export default Paint;
