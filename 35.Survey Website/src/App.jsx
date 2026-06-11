import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BasicInfo from "./Components/BasicInfo";
import Questions from "./Components/Questions";
import { useEffect, useState } from "react";
import Verify from "./Components/Verify.JSX";
import Thanks from "./Components/Thanks";
import AboutUs from "./Components/AboutUs";
import Intro from "./Components/Intro";

function App() {
  const initialBasicData = JSON.parse(localStorage.getItem("data") || "{}");
  const initialQuestions = JSON.parse(
    localStorage.getItem("questionsdata") || "{}"
  );

  const [basicData, setBasicData] = useState(initialBasicData);
  const [question, setQuestions] = useState(initialQuestions);
  const handleBasicData = (name, email, contact) => {
    const myBasicData = {
      name: name,
      email: email,
      contact: contact,
    };
    setBasicData(myBasicData);
  };
  const addQuestionData = (profession, interests, media) => {
    const myQuestionData = {
      profession: profession,
      interests: interests,
      media: media,
    };
    setQuestions(myQuestionData);
  };

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(basicData));
    localStorage.setItem("questionsdata", JSON.stringify(question));
  }, [basicData, question]);
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route
            path="/basicDetails"
            element={<BasicInfo BasicData={handleBasicData} />}
          />
          <Route
            path="/questions"
            element={<Questions addQuestionData={addQuestionData} />}
          />
          <Route
            path="/details"
            element={<Verify basicData={basicData} questionData={question} />}
          />
          <Route path="/thanks" element={<Thanks />} />
          <Route path="/about_Us" element={<AboutUs />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
