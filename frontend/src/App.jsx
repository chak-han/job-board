import { useState } from "react";
import "./App.css";
import JobList from "./components/JobList";

function App() {
  const [jobs] = useState([
    {
      id: 1,
      company: "Naver",
      position: "FrontEnd",
    },
    {
      id: 2,
      company: "Toss",
      position: "BackEnd",
    },
    {
      id: 3,
      company: "BaeMin",
      position: "FullStack",
    },
  ]);
  return (
    <>
      <h1>채용 공고</h1>
      <JobList jobs={jobs} />
    </>
  );
}

export default App;
