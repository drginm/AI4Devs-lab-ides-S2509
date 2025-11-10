import { z } from 'zod';

export const candidateSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email format'),
  phone: z.string().min(1, 'Phone is required'),
  address: z.string().min(1, 'Address is required'),
  education: z.string().min(1, 'Education is required'),
  workExperience: z.string().min(1, 'Work experience is required'),
  cvFile: z.instanceof(File).nullable().optional(),
});

export type CandidateFormData = z.infer<typeof candidateSchema>;

