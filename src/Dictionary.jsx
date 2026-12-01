import React, { useState } from "react";
import axios from "axios";
import Results from "./Results";
import "./Dictionary.css";

export default function Dictionary() {
  const [keyword, setKeyword] = useState(null);
  const [results, setResults] = useState(null);

  function handleKeywordChange(event) {
    setKeyword(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    //Documentation: https://www.shecodes.io/learn/apis/dictionary?_gl=1*9lljsy*_up*MQ..*_ga*NzczMzIyNTc1LjE3OTU5OTQxODY.*_ga_HB45F6ZNE6*czE3OTU5OTQxODUkbzEkZzEkdDE3OTU5OTQxODgkajU3JGwwJGgw
    let apiKey = "6a9deo698c10843af1d451t2df75b880";
    let apiUrl = `https://api.shecodes.io/dictionary/v1/define?word=${keyword}&key=${apiKey}`;
    axios.get(apiUrl).then(handleResponse);
  }

  function handleResponse(response) {
    setResults({
      word: response.data.word,
      phonetic: response.data.phonetic,
      meanings: response.data.meanings,
    });
  }

  return (
    <div className="Dictionary">
      <form onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Type an English word"
          onChange={handleKeywordChange}
        />
        <input type="submit" value="Search" />
      </form>
      <Results data={results} />
    </div>
  );
}
