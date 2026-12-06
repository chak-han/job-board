import { useEffect, useState } from "react";
import "./App.css";
import JobList from "./components/JobList";
import type { Job } from "./types";

function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadJobs() {
      try {
        const res = await fetch("/jobs.json");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: Job[] = await res.json();
        setJobs(data);
      } catch {
        setError("공고를 불러오지 못했습니다.");
      } finally {
        setIsLoading(false);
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

  if (isLoading) {
    return <p>공고를 불러오는 중...</p>;
  }
  if (error) {
    return <p>{error}</p>;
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
