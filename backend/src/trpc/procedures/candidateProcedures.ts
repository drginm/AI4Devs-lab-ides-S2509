import { z } from 'zod';
import { router, publicProcedure } from '../router';
import * as candidateService from '../../services/candidateService';

const candidateInputSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email format'),
  phone: z.string().min(1, 'Phone is required'),
  address: z.string().min(1, 'Address is required'),
  education: z.string().min(1, 'Education is required'),
  workExperience: z.string().min(1, 'Work experience is required'),
  cvFilePath: z.string().optional(),
});

export const candidateRouter = router({
  create: publicProcedure
    .input(candidateInputSchema)
    .mutation(async ({ input }) => {
      const candidate = await candidateService.createCandidate(input);
      return candidate;
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const candidate = await candidateService.getCandidateById(input.id);
      return candidate;
    }),

  getAll: publicProcedure.query(async () => {
    const candidates = await candidateService.getAllCandidates();
    return candidates;
  }),
});

