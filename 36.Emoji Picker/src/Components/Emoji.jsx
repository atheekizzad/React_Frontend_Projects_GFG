import React, { useRef } from "react";
import EmojiPicker from "emoji-picker-react";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Emoji.css";
import axios from "axios";

function Emoji() {
  const [emoji, setEmoji] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const inputRef = useRef(null);
  const clipBoardCopy = async (icon) => {
    try {
      await navigator.clipboard.writeText(icon);

      toast.success(`${icon} Copied to Clipboard`, {
        position: "top-right", // Toast position
        autoClose: 2000, // Close after 2 seconds
        hideProgressBar: false, // Show progress bar
        closeOnClick: true, // Close on click
        pauseOnHover: true, // Pause timer on hover
        draggable: true, // Allow drag to dismiss
        theme: "colored", // Colored theme (success is green)
        icon: "📋",
      });
    } catch (err) {
      console.error(err);

      toast.error(`Failed to Copy ${icon}`, {
        position: "top-right",
        theme: "dark",
      });
    }
  };

  const handleEmojiClick = (emojidata) => {
    setEmoji((prev) => prev + emojidata.emoji);
    clipBoardCopy(emojidata.emoji);
    setSelectedEmoji(emojidata.emoji);
    inputRef.current.focus();
  };
  const handleClear = () => {
    setEmoji("");
    setSelectedEmoji("");

    toast.success(`All Cleared`, {
      position: "top-right", // Toast position
      autoClose: 2000, // Close after 2 seconds
      hideProgressBar: false, // Show progress bar
      closeOnClick: true, // Close on click
      pauseOnHover: true, // Pause timer on hover
      draggable: true, // Allow drag to dismiss
      theme: "colored", // Colored theme (success is green)
      icon: "🧹",
    });
  };

  const handleCopy = async (content) => {
    try {
      await navigator.clipboard.writeText(content);

      toast.success(`Input Copied to Clipboard`, {
        position: "top-right", // Toast position
        autoClose: 2000, // Close after 2 seconds
        hideProgressBar: false, // Show progress bar
        closeOnClick: true, // Close on click
        pauseOnHover: true, // Pause timer on hover
        draggable: true, // Allow drag to dismiss
        theme: "colored", // Colored theme (success is green)
        icon: "📋",
      });
    } catch (err) {
      console.error(err);

      toast.error(`Failed to Copy Input`, {
        position: "top-right",
        theme: "dark",
      });
    }
  };

  const handleSend = async () => {
    const dataToSend = { message: emoji };
    try {
      const res = await axios.post("http://localhost:4700/", dataToSend);
      console.log(res.data.message);
    } catch (err) {
      console.err("Failed to Send", err);
    }
  };
  return (
    <div className="container">
      <h1 className="emoji-title">
        📙Emoji Picker with Toast Notification with React Libraries
      </h1>
      <h3 className="emoji-subtitle">Selected Emoji :{selectedEmoji}</h3>
      <div className="emoji-input-group">
        <input
          className="emoji-input"
          ref={inputRef}
          type="text"
          value={emoji}
          onChange={(e) => setEmoji(e.target.value)}
          placeholder="You can type or pick emojis"
        />
        <button
          className="emoji-button"
          onClick={() => handleCopy(emoji)}
          disabled={emoji === ""}
        >
          Copy
        </button>
        <button
          className="emoji-clear-button"
          onClick={handleClear}
          disabled={emoji === ""}
        >
          Clear
        </button>
        <button
          className="emoji-send-button"
          disabled={emoji === ""}
          onClick={handleSend}
        >
          Send
        </button>
      </div>

      <EmojiPicker
        className="custom-emoji-picker"
        onEmojiClick={handleEmojiClick}
        skinTonesDisabled={false}
      />

      <ToastContainer />
    </div>
  );
}

export default Emoji;
