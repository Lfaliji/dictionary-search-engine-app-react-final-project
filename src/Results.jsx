import React from "react";
import Meaning from "./Meaning";
import "./Results.css";

export default function Results(props) {
  if (props.data) {
    return (
      <div className="Results">
        <h2>{props.data.word}</h2>
        <ul>
          {props.data.meanings.map((meaning, index) => (
            <div key={index}>
              <Meaning meaning={meaning} />
            </div>
          ))}
        </ul>
      </div>
    );
  } else {
    return null;
  }
}
