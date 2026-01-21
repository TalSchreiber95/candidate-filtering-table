export type CandidateStatus = "New" | "Interview" | "Hired" | "";
export type CandidatePositions = "Frontend" | "Backend" | "Fullstack" | "";

export interface Candidate {
  id: number;
  name: string;
  email: string;
  position: CandidatePositions;
  status: CandidateStatus;
  yearsOfExperience: number | undefined;
}

export type FiltersType = Pick<
  Candidate,
  "name" | "position" | "status" | "yearsOfExperience"
>;
// I saw that i can use Pick to select a specific keys from an existing type.
