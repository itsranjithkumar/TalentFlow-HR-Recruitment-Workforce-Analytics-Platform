
export type CandidateStatus =
  | "Applied"
  | "Screening"
  | "Interview"
  | "Offered"
  | "Hired"
  | "Rejected";

export interface Candidate {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  experience: number;
  source: string;
  status: CandidateStatus;
  appliedDate: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  openings: number;
  status: "Active" | "Closed";
}

export interface Interview {
  id: string;
  candidate: string;
  position: string;
  interviewer: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}
