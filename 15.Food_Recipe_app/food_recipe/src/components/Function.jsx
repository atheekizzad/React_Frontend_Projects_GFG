import React, { useEffect, useState } from "react";
import "./Function.css";
import ProcessDetails from "./ProcessDetails";
function Function() {
  const [recipes, setRecipes] = useState([]);
  const [alertmsg, setAlertmsg] = useState("");
  const [keyWord, setKeyWord] = useState("");
  const spoonacularAPIKey = import.meta.env.VITE_SPOONACULAR_API_KEY;

  const foodfetch = async (recipeName) => {
    console.log("API Key:", import.meta.env.VITE_SPOONACULAR_API_KEY);
    try {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?query=${recipeName}&apiKey=${spoonacularAPIKey}&number=5`
      );

      if (!res.ok) {
        throw new Error();
      } else {
        const data = await res.json();
        const outcome = data.results;
        if (outcome.length == 0) {
          setAlertmsg("No Matches Found");
        }
        setRecipes(outcome);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="function-container">
      <h1>Food Recipe Finder</h1>
      <input
        type="text"
        value={keyWord}
        onChange={(e) => setKeyWord(e.target.value)}
        placeholder="Enter the recipe here"
      />
      <button onClick={() => foodfetch(keyWord)}>Click</button>
      {alertmsg && <p className="alert-message">{alertmsg}</p>}

      <ul>
        {recipes.map((item, index) => {
          return (
            <li key={index}>
              <h3>{item.title}</h3>
              <img src={item.image} alt={item.title} />
              <h2>Recipe ID : {item.id}</h2>
              <ProcessDetails
                id={item.id}
                spoonacularAPIKey={spoonacularAPIKey}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Function;
