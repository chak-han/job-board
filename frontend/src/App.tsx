import { useState } from "react";
import "./App.css";
import JobList from "./components/JobList";
import type { Job } from "./types";

function App() {
  const [jobs] = useState<Job[]>([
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

  const [saveIds, setSaveIds] = useState<number[]>([]);

  function handleToggleSave(id: number) {
    if (saveIds.includes(id)) {
      setSaveIds(saveIds.filter((saveId) => saveId !== id));
    } else {
      setSaveIds([...saveIds, id]);
    }
  }
  const savedJobs = jobs.filter((job) => saveIds.includes(job.id));

  return (
    <>
      <h1>채용 공고</h1>
      <JobList jobs={jobs} saveIds={saveIds} onToggleSave={handleToggleSave} />
      <h2>보관함 ({savedJobs.length})</h2>
      {savedJobs.length === 0 ? (
        <p>저장된 공고가 없습니다.</p>
      ) : (
        <JobList
          jobs={savedJobs}
          saveIds={saveIds}
          onToggleSave={handleToggleSave}
        />
      )}
    </>
  );
}

export default App;
