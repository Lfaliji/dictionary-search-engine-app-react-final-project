import React from "react";
import Synonyms from "./Synonyms";
import "./Meaning.css";

export default function Meaning(props) {
  return (
    <div className="Meaning">
      <h3 className="meaning-class"> {props.meaning.partOfSpeech}</h3>
      <p className="meaning-definition">{props.meaning.definition}</p>

      <p className="meaning-example">{props.meaning.example}</p>

      <Synonyms synonyms={props.meaning.synonyms} />
    </div>
  );
}
