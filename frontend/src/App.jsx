import { useState } from "react";
import SurveyForm from "./SurveyForm";
import Results from "./Results";
import LandingPage from "./LandingPage";
import "./App.css";

function App() {
  const [page, setPage] = useState("landing");
  const [results, setResults] = useState(null);
  const [userResponses, setUserResponses] = useState(null);

  return (
    <div className="app-container">
      {page === "landing" && (
        <LandingPage onStart={() => setPage("survey")} />
      )}

      {page === "survey" && !results && (
        <SurveyForm 
          setResults={setResults} 
          setUserResponses={setUserResponses} 
        />
      )}

      {results && <Results 
        results={results} 
        userResponses={userResponses} 
      />}
    </div>
  );
}

export default App;