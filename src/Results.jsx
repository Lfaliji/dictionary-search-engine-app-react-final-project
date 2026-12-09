import React from "react";
import Meaning from "./Meaning";
import "./Results.css";
import Pronunciation from "./Pronunciation";
import AmericanPronunciation from "./AmericanPronunciation";

export default function Results(props) {
  if (props.data) {
    return (
      <div className="Results">
        <section>
          <div className="section-phonetics">
            <h2 className="section-phonetics-word">{props.data.word}</h2>
            <p className="section-phonetics-transcription">
              {props.data.phonetic}
            </p>
          </div>
          <div className="section-pronunciation">
            <Pronunciation pronunciation={props.data.word} />
            <AmericanPronunciation pronunciation={props.data.word} />
          </div>
        </section>
        {props.data.meanings.map((meaning, index) => (
          <section key={index}>
            <Meaning meaning={meaning} />
          </section>
        ))}
      </div>
    );
  } else {
    return null;
  }
}
