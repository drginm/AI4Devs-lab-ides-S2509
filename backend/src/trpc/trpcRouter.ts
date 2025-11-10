import { router } from './router';
import { candidateRouter } from './procedures/candidateProcedures';

export const appRouter = router({
  candidate: candidateRouter,
});

export type AppRouter = typeof appRouter;

