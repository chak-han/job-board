import type { Job } from "../types";

type JobCardProps = {
  job: Job;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
};

function JobCard({ job, isSaved, onToggleSave }: JobCardProps) {
  return (
    <div>
      {job.id} {job.company} {job.position} {job.location} {job.career} 마감{" "}
      {job.deadline}
      <button onClick={() => onToggleSave(job.id)}>
        {isSaved ? "저장 취소" : "저장"}
      </button>
    </div>
  );
}

export default JobCard;
