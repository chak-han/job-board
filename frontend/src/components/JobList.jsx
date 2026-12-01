import JobCard from "./JobCard";

function JobList({ jobs }) {
  return (
    <div>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            <JobCard job={job} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default JobList;
