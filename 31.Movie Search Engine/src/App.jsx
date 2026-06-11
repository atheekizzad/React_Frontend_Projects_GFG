import "./App.css";
import MovieCard from "./Components/MovieCard";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Trailer from "./Components/Trailer";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MovieCard></MovieCard>} />
          <Route path="/details/:id" element={<Trailer></Trailer>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
