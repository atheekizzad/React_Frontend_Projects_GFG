import "./App.css";
import Combine from "./components/Combine";
import HighScore from "./components/ListScore";
import Qbank from "./components/Qbank";
import Showpage from "./components/Showpage";

function App() {
  return (
    <div className="App">
      <div className="split-screen">
        <div className="left-panel">
          <Showpage></Showpage>
        </div>
        <div className="left-panel">
          <Combine></Combine>
        </div>
      </div>
    </div>
  );
}

export default App;
