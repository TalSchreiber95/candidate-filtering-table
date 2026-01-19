export type CandidateStatus = 'New' | 'Interview' | 'Hired';

export interface Candidate {
  id: number;
  name: string;
  email: string;
  position: string;
  status: CandidateStatus;
  yearsOfExperience: number;
}

export type FiltersType = {
  name: string;
  position: string;
  status: string;
  yearsOfExperience: number | '';
};
