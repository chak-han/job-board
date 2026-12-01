function JobCard({ job }) {
  return (
    <div>
      {job.id} {job.company} {job.position}
    </div>
  );
}

export default JobCard;
