import { Router } from 'express';
import * as candidateController from '../controllers/candidateController';
import { upload } from '../middleware/uploadMiddleware';

const router = Router();

router.post(
  '/',
  upload.single('cv'),
  candidateController.createCandidate
);

router.get('/:id', candidateController.getCandidateById);

router.get('/', candidateController.getAllCandidates);

export default router;

