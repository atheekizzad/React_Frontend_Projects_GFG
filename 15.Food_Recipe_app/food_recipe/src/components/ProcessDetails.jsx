import React, { useEffect, useState } from "react";
import parse from "html-react-parser";
import "./ProcessDetails.css";

function ProcessDetails(props) {
  const [processes, setProcesses] = useState({});
  const [alertmsg, setAlertmsg] = useState("");

  const recipeProcess = async (recipeId) => {
    const url = `https://api.spoonacular.com/recipes/${recipeId}/information?apiKey=${props.spoonacularAPIKey}&includeNutrition=false`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        setAlertmsg("Recipe Details not found");
      } else {
        const data = await res.json();
        const instructions = data.instructions;
        setProcesses((prev) => ({
          ...prev,
          [recipeId]: instructions,
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    recipeProcess(props.id);
  }, [props.id]);

  return (
    <div className="process-details-container">
      {alertmsg && <p className="loading-message">{alertmsg}</p>}
      {processes[props.id] && parse(processes[props.id])}
    </div>
  );
}

export default ProcessDetails;
