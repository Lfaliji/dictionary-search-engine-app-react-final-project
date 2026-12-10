import React, { useState } from "react";
import axios from "axios";
import Results from "./Results";
import Images from "./Images";
import "./Dictionary.css";

export default function Dictionary(props) {
  const [keyword, setKeyword] = useState(props.defaultValue);
  const [results, setResults] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [images, setImages] = useState(null);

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

    let imageApiKey = "59079778-479a20b66daf36f0569385f95";
    let imageApiUrl = `https://pixabay.com/api/?key=${imageApiKey}&q=${word}&image_type=photo&per_page=9`;
    axios.get(imageApiUrl).then(handleImageApiResponse);
  }

  function handleResponse(response) {
    if (response.data.meanings) {
      setResults({
        word: response.data.word,
        phonetic: response.data.phonetic,
        meanings: response.data.meanings,
      });
    } else {
      setResults(null);
      setImages(null);
      alert("🔍Oops! Word not found. Please enter a valid English word.");
    }
  }

  function handleImageApiResponse(response) {
    setImages(response.data.hits);
  }

  if (loaded) {
    return (
      <div className="Dictionary">
        <section className="section-search">
          <form onSubmit={handleSubmit}>
            <span className="material-symbols-outlined">search</span>
            <input
              className="search-bar"
              type="search"
              placeholder="Type an English word"
              onChange={handleKeywordChange}
              value={keyword}
            />
            <input className="search-button" type="submit" value="Search" />
          </form>
        </section>
        <small>
          Try{" "}
          <button
            className="hint-button"
            type="button"
            value="artistic"
            onClick={handleHint}
          >
            artistic
          </button>{" "}
          <button
            className="hint-button"
            type="button"
            value="whisper"
            onClick={handleHint}
          >
            whisper
          </button>
          <button
            className="hint-button"
            type="button"
            value="lightning"
            onClick={handleHint}
          >
            lightning
          </button>
        </small>

        <Results data={results} />
        {results && <Images images={images} data={results.word} />}
      </div>
    );
  } else {
    ("loading");
    load();
  }
}
