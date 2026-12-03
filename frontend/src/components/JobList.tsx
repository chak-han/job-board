import JobCard from "./JobCard";
import type { Job } from "../types";

type JobListProps = {
  jobs: Job[];
  saveIds: number[];
  onToggleSave: (id: number) => void;
};

function JobList({ jobs, saveIds, onToggleSave }: JobListProps) {
  return (
    <div>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            <JobCard
              job={job}
              isSaved={saveIds.includes(job.id)}
              onToggleSave={onToggleSave}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default JobList;
