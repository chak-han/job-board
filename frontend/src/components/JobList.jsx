import JobCard from "./JobCard";

function JobList({ jobs, saveIds, onToggleSave }) {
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
