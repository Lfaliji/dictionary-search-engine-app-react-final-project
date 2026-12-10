import React from "react";
import "./App.css";
import Dictionary from "./Dictionary";

export default function App() {
  return (
    <div className="App">
      <div className="container">
        {" "}
        <header className="App-header">
          <h1>Dictionary</h1>
          <h2>What word would you like to explore?</h2>
        </header>
        <main>
          <Dictionary defaultValue="supernova" />
        </main>
        <footer className="App-footer">
          <small>
            This project was coded by{" "}
            <a
              href="https://github.com/Lfaliji"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chadia Lfaliji
            </a>{" "}
            and is open-sourced on{" "}
            <a
              href="https://github.com/Lfaliji/dictionary-search-engine-app-react-final-project"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{" "}
            and hosted on{" "}
            <a
              href="https://dictionary-search-engine-app-react.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Netlify
            </a>
            .
          </small>
        </footer>
      </div>
    </div>
  );
}
