import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { errorMiddleware } from './middleware/errorMiddleware';
import candidateRoutes from './routes/candidateRoutes';
import { appRouter } from './trpc/trpcRouter';

dotenv.config();

export const app = express();
const port = process.env.PORT || 3010;

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads directory if it doesn't exist

const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Health check endpoint
app.get('/', (req, res) => {
  res.send('Hola LTI!');
});

// REST API routes
app.use('/api/candidates', candidateRoutes);

// tRPC endpoint
app.use(
  '/trpc',
  createExpressMiddleware({
    router: appRouter,
    createContext: () => ({}),
  })
);

// Error handling middleware (must be last)
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
