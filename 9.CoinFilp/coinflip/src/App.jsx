import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";
import Cointask from "./Cointask";
import CoinToss from "./CoinToss";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <CoinToss></CoinToss>
    </div>
  );
}

export default App;
