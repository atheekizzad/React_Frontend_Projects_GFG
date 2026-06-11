import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import BMI from "./Components/BMI";
import Nutrition from "./Components/Nutrition";
import Home from "./Components/Home";
function App() {
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/bmi", label: "BMI" },
    { path: "/nutrition", label: "Nutrition" },
  ];
  return (
    <Router>
      <div className="App">
        <nav className="nav-bar">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bmi" element={<BMI />} />
          <Route path="/nutrition" element={<Nutrition />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
