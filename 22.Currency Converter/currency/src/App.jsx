import { useEffect, useState } from "react";
import Dropdown from "react-dropdown";
import { HiSwitchHorizontal } from "react-icons/hi";
import Flag from "./Flag";
import "./App.css";

function App() {
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("");
  const [options, setOptions] = useState([]);
  const [info, setInfo] = useState();
  const [output, setOutput] = useState(0);
  const [input, setInput] = useState();
  const [alert, setAlert] = useState("");
  const [history, setHistory] = useState([]);
  const [fromflag, setFromflag] = useState("");
  const [toflag, setToflag] = useState("");

  const fetchCurrency = async (from) => {
    try {
      const res = await fetch(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`
      );
      const data = await res.json();

      const currency = await data[from];
      setInfo(currency);

      const keyscurrecy = Object.keys(currency);
      setOptions(keyscurrecy);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchCurrency(from);
  }, [from]);

  const handleSwitch = () => {
    setFrom(to);
    setTo(from);
  };

  const handleClick = () => {
    if (!input) {
      setAlert("Enter valid Amount");
      setOutput("");
    } else if (!to) {
      setAlert("Select the target currency");
      setOutput("");
    } else {
      const fromcode = from.slice(0, 2).toUpperCase();
      setFromflag(fromcode);
      const tocode = to.slice(0, 2).toUpperCase();
      setToflag(tocode);
      const rate = info[to];
      const final = rate * parseFloat(input);
      setOutput(final);
      const results =
        input +
        " " +
        from.toLocaleUpperCase() +
        "=" +
        final.toFixed(2) +
        " " +
        to.toUpperCase();
      setHistory((prev) => [...prev, results]);

      setAlert("");
    }
  };
  const handleReset = () => {
    setAlert("");
    setFrom("");
    setInput("");
    setOutput("");
    setTo("");
  };
  return (
    <div className="App">
      <h1>Currency Converter</h1>
      <input
        type="number"
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter the Amount"
      />
      <h3>From</h3>

      <Dropdown
        className="my-dropdown"
        controlClassName="my-control"
        menuClassName="my-menu"
        options={options}
        onChange={(e) => setFrom(e.value)}
        value={from}
        placeholder="From"
      />

      <button onClick={handleSwitch}>
        <HiSwitchHorizontal></HiSwitchHorizontal>
      </button>
      <h3>To</h3>
      <Dropdown
        className="my-dropdown"
        controlClassName="my-control"
        menuClassName="my-menu"
        options={options}
        onChange={(e) => setTo(e.value)}
        value={to}
        placeholder="to"
      />
      <button onClick={handleClick}>Convert</button>
      <button onClick={handleReset}>Reset</button>
      {alert && <h3>{alert}</h3>}
      {output != 0 && (
        <div
          className="output"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <Flag name={fromflag}></Flag>
          <h3> {input + " " + from.toLocaleUpperCase()}</h3>
          <h3>=</h3>
          <Flag name={toflag}></Flag>
          <h3>{output.toFixed(2) + " " + to.toUpperCase()}</h3>
        </div>
      )}
      <h2>History</h2>
      <ul>
        {history.map((hist, index) => {
          return <li key={index}>{hist}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;
