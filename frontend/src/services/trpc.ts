import { createTRPCReact } from '@trpc/react-query';
import { httpBatchLink } from '@trpc/client';
import type { AppRouter } from '../../../backend/src/trpc/trpcRouter';

export const trpc = createTRPCReact<AppRouter>();

const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3010';

export const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: `${apiBaseUrl}/trpc`,
    }),
  ],
});

