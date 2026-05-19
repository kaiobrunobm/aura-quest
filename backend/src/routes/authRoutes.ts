import { Router } from 'express';
import { verifyGoogleToken } from '../controllers/authController';

const router = Router();

router.post('/google/verify', verifyGoogleToken);

export default router;
