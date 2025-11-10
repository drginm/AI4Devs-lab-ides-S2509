import { Request, Response, NextFunction } from 'express';
import * as candidateService from '../services/candidateService';
import { AppErrorClass } from '../middleware/errorMiddleware';

export const createCandidate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const candidateData = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      education: req.body.education,
      workExperience: req.body.workExperience,
      cvFilePath: req.file?.path,
    };

    const candidate = await candidateService.createCandidate(candidateData);

    res.status(201).json({
      status: 'success',
      data: candidate,
    });
  } catch (error) {
    next(error);
  }
};

export const getCandidateById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      throw new AppErrorClass('Invalid candidate ID', 400);
    }

    const candidate = await candidateService.getCandidateById(id);

    res.status(200).json({
      status: 'success',
      data: candidate,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllCandidates = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const candidates = await candidateService.getAllCandidates();

    res.status(200).json({
      status: 'success',
      data: candidates,
    });
  } catch (error) {
    next(error);
  }
};

