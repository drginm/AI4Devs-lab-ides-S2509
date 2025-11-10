export interface CandidateInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  workExperience: string;
  cvFilePath?: string;
}

export interface Candidate extends CandidateInput {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

