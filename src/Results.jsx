import React from "react";
import Meaning from "./Meaning";
import "./Results.css";
import Pronunciation from "./Pronunciation";
import AmericanPronunciation from "./AmericanPronunciation";

export default function Results(props) {
  if (props.data) {
    return (
      <div className="Results">
        <h2>{props.data.word}</h2>
        <p>{props.data.phonetic}</p>
        <Pronunciation pronunciation={props.data.word} />
        <AmericanPronunciation pronunciation={props.data.word} />
        {props.data.meanings.map((meaning, index) => (
          <div key={index}>
            <Meaning meaning={meaning} />
          </div>
        ))}
      </div>
    );
  } else {
    return null;
  }
}
