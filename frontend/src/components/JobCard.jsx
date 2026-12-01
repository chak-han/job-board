function JobCard({ job, isSaved, onToggleSave }) {
  return (
    <div>
      {job.id} {job.company} {job.position}
      <button onClick={() => onToggleSave(job.id)}>
        {isSaved ? "저장 취소" : "저장"}
      </button>
    </div>
  );
}

export default JobCard;
