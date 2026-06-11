import "./App.css";
import CardNo from "./Components/CardNo";
import PasswordChecker from "./Components/PasswordChecker";
import PasswordCheckerValidator from "./Components/PasswordCheckerValidator";
import Validator from "./Components/Validator";

function App() {
  return (
    <div className="App">
      <div className="component-box">
        {" "}
        <PasswordCheckerValidator></PasswordCheckerValidator>
      </div>
      <div className="component-box">
        {" "}
        <PasswordChecker></PasswordChecker>
      </div>
      <div className="component-box">
        {" "}
        <CardNo></CardNo>
      </div>
      <div className="component-box">
        <Validator></Validator>
      </div>
    </div>
  );
}

export default App;
