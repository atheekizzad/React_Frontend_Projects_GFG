import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { random } from "@ctrl/tinycolor";
function App() {
  const [advice, setAdvice] = useState("");
  const [alert, setAlert] = useState("");
  const [loading, setLoading] = useState(false);
  const [bgColor, setBgColor] = useState("#ffff");

  const getRandomColor = () => {
    return random().toHexString();
  };
  useEffect(() => {
    handleClick();
  }, []);
  const handleClick = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://api.adviceslip.com/advice?timestamp=${new Date().getTime()}`
      );
      setAdvice(res.data.slip.advice);
      setBgColor(getRandomColor());
      setAlert("");
    } catch (err) {
      setAlert("Failed to fetch Advice from API");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="App">
      <h2>Quote Generator</h2>
      {!loading && <h3 style={{ color: bgColor }}>{advice}</h3>}
      <button onClick={handleClick}>Take Advice</button>
      {alert && <h2> {alert}</h2>}
      {loading && <h2>loading....</h2>}
    </div>
  );
}

export default App;
