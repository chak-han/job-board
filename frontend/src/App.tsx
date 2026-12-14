import { useEffect, useState } from "react";
import "./App.css";
import JobList from "./components/JobList";
import { useQuery } from "@tanstack/react-query";
import type { Job } from "./types";

type SortOrder = "asc" | "desc";

async function fetchJobs(): Promise<Job[]> {
  const res = await fetch("/jobs.json");
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

function App() {
  const { data, status } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });
  const jobs = data ?? [];

  const [saveIds, setSaveIds] = useState<number[]>(() =>
    JSON.parse(localStorage.getItem("saveIds") ?? "[]"),
  );
  useEffect(() => {
    localStorage.setItem("saveIds", JSON.stringify(saveIds));
  }, [saveIds]);

  const [position, setPosition] = useState("all");
  const [location, setLocation] = useState("all");
  const [career, setCareer] = useState("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [keyword, setKeyword] = useState("");

  function handleToggleSave(id: number) {
    if (saveIds.includes(id)) {
      setSaveIds(saveIds.filter((saveId) => saveId !== id));
    } else {
      setSaveIds([...saveIds, id]);
    }
  }

  const savedJobs = jobs.filter((job) => saveIds.includes(job.id));

  const filteredJobs = jobs.filter(
    (job) =>
      (position === "all" || job.position === position) &&
      (location === "all" || job.location === location) &&
      (career === "all" || job.career === career) &&
      job.company.toLowerCase().includes(keyword.toLowerCase()),
  );

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    const diff =
      new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    return sortOrder === "asc" ? diff : -diff;
  });

  const emptyMessage =
    jobs.length === 0
      ? "등록된 공고가 없습니다."
      : "조건에 맞는 공고가 없습니다.";

  if (status === "pending") {
    return <p>공고를 불러오는 중...</p>;
  }
  if (status === "error") {
    return <p>공고를 불러오지 못했습니다.</p>;
  }

  return (
    <>
      <h1>채용 공고</h1>
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="회사 이름 검색"
      />
      <select value={position} onChange={(e) => setPosition(e.target.value)}>
        <option value="all">전체</option>
        <option value="FrontEnd">FrontEnd</option>
        <option value="BackEnd">BackEnd</option>
        <option value="FullStack">FullStack</option>
        <option value="Mobile">Mobile</option>
        <option value="Data">Data</option>
      </select>
      <select value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="all">전체</option>
        <option value="서울">서울</option>
        <option value="경기">경기</option>
        <option value="부산">부산</option>
        <option value="대전">대전</option>
        <option value="원격">원격</option>
      </select>
      <select value={career} onChange={(e) => setCareer(e.target.value)}>
        <option value="all">전체</option>
        <option value="신입">신입</option>
        <option value="경력">경력</option>
        <option value="무관">무관</option>
      </select>
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value as SortOrder)}
      >
        <option value="asc">마감 빠른 순</option>
        <option value="desc">마감 늦은 순</option>
      </select>
      {filteredJobs.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <JobList
          jobs={sortedJobs}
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
