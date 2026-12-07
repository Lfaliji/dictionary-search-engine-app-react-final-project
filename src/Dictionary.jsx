import React, { useState } from "react";
import axios from "axios";
import Results from "./Results";
import "./Dictionary.css";

export default function Dictionary(props) {
  const [keyword, setKeyword] = useState(props.defaultValue);
  const [results, setResults] = useState(null);
  const [loaded, setLoaded] = useState(false);

  function handleKeywordChange(event) {
    setKeyword(event.target.value);
  }

  function load() {
    setLoaded(true);
    search();
  }

  function handleSubmit(event) {
    event.preventDefault();
    search();
  }

  function handleHint(event) {
    event.preventDefault();
    setKeyword(event.target.value);
    search(event.target.value);
  }

  function search(word = keyword) {
    //Documentation: https://www.shecodes.io/learn/apis/dictionary?_gl=1*9lljsy*_up*MQ..*_ga*NzczMzIyNTc1LjE3OTU5OTQxODY.*_ga_HB45F6ZNE6*czE3OTU5OTQxODUkbzEkZzEkdDE3OTU5OTQxODgkajU3JGwwJGgw
    let apiKey = "6a9deo698c10843af1d451t2df75b880";
    let apiUrl = `https://api.shecodes.io/dictionary/v1/define?word=${word}&key=${apiKey}`;
    axios.get(apiUrl).then(handleResponse);
  }

  function handleResponse(response) {
    setResults({
      word: response.data.word,
      phonetic: response.data.phonetic,
      meanings: response.data.meanings,
    });
  }

  if (loaded) {
    return (
      <div className="Dictionary">
        <form onSubmit={handleSubmit}>
          <input
            type="search"
            placeholder="Type an English word"
            onChange={handleKeywordChange}
            value={keyword}
          />
          <input type="submit" value="Search" />
        </form>
        <small>
          Try{" "}
          <button type="button" value="artistic" onClick={handleHint}>
            artistic
          </button>{" "}
          <button type="button" value="whisper" onClick={handleHint}>
            whisper
          </button>
          <button type="button" value="lightning" onClick={handleHint}>
            lightning
          </button>
        </small>
        <Results data={results} />
      </div>
    );
  } else {
    ("loading");
    load();
  }
}
