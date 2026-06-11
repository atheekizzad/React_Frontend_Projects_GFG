import Coin from "./components/Coin";
import FlipCoin from "./components/FlipCoin";
import Rolldice from "./components/Rolldice";
import "./App.css";
import NumberHub from "./components/NumberHub";

function App() {
  return (
    <div className="App">
      <div className="container">
        <Rolldice></Rolldice>
        <FlipCoin></FlipCoin>
        <NumberHub></NumberHub>
      </div>
    </div>
  );
}

export default App;
