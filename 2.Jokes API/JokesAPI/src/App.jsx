import Joke from "./assets/components/Joke";
import QuotesS from "./assets/components/QuotesS";
import Images from "./assets/components/Images";
import Cat from "./assets/components/Cat";
import styled from "styled-components";

function App() {
  return (
    <body>
      <h1>Joke or Quote Generator Using React and API</h1>

      <Joke />
      <QuotesS />
      <Images />
      <Cat />
    </body>
  );
}

export default App;
