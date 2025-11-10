import prisma from '../config/db';
import { CandidateInput } from '../models/Candidate';
import { AppErrorClass } from '../middleware/errorMiddleware';

export const createCandidate = async (data: CandidateInput) => {
  try {
    // Check if candidate with email already exists
    const existingCandidate = await prisma.candidate.findUnique({
      where: { email: data.email },
    });

    if (existingCandidate) {
      throw new AppErrorClass('Candidate with this email already exists', 400);
    }

    const candidate = await prisma.candidate.create({
      data,
    });

    return candidate;
  } catch (error) {
    if (error instanceof AppErrorClass) {
      throw error;
    }
    throw new AppErrorClass('Failed to create candidate', 500);
  }
};

export const getCandidateById = async (id: number) => {
  try {
    const candidate = await prisma.candidate.findUnique({
      where: { id },
    });

    if (!candidate) {
      throw new AppErrorClass('Candidate not found', 404);
    }

    return candidate;
  } catch (error) {
    if (error instanceof AppErrorClass) {
      throw error;
    }
    throw new AppErrorClass('Failed to fetch candidate', 500);
  }
};

export const getAllCandidates = async () => {
  try {
    const candidates = await prisma.candidate.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return candidates;
  } catch (error) {
    throw new AppErrorClass('Failed to fetch candidates', 500);
  }
};

