import React from "react";
import Options from "./Options";
import "font-awesome/css/font-awesome.min.css";

function Question(props) {
  return (
    <div>
      <h3>
        {props.id}.{props.question}
      </h3>

      <Options
        options={props.options}
        onChange={props.onChange}
        selectedOption={props.selectedOption}
      ></Options>
      <div>
        {props.currentquestion > 0 && (
          <button onClick={props.previous} className="btn btn-outline-primary">
            {" "}
            <i className="fa fa-arrow-left"></i>
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary  "
          disabled={!props.selectedOption}
          onClick={props.onSubmit}
        >
          Submit
        </button>
        {props.currentquestion < props.totalQuestion - 1 && (
          <button onClick={props.next} className="btn btn-outline-primary">
            {" "}
            <i className="fa fa-arrow-right"></i>
          </button>
        )}
      </div>
    </div>
  );
}

export default Question;
