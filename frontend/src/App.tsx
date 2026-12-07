import { useEffect, useState } from "react";
import "./App.css";
import JobList from "./components/JobList";
import type { Job } from "./types";

type Status = "loading" | "error" | "success";

function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    async function loadJobs() {
      try {
        const res = await fetch("/jobs.json");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: Job[] = await res.json();
        setJobs(data);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    }
    loadJobs();
  }, []);

  const [saveIds, setSaveIds] = useState<number[]>([]);

  function handleToggleSave(id: number) {
    if (saveIds.includes(id)) {
      setSaveIds(saveIds.filter((saveId) => saveId !== id));
    } else {
      setSaveIds([...saveIds, id]);
    }
  }
  const savedJobs = jobs.filter((job) => saveIds.includes(job.id));

  if (status === "loading") {
    return <p>공고를 불러오는 중...</p>;
  }
  if (status === "error") {
    return <p>공고를 불러오지 못했습니다.</p>;
  }

  return (
    <>
      <h1>채용 공고</h1>
      {jobs.length === 0 ? (
        <p>등록된 공고가 없습니다.</p>
      ) : (
        <JobList
          jobs={jobs}
          saveIds={saveIds}
          onToggleSave={handleToggleSave}
        />
      )}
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
