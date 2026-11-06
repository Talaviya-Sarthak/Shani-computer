import { Router } from 'express';
import { TranslateController } from '../controllers/translate.controller';

const router = Router();

// Translation endpoint (can be called by frontend for live auto-translation with caching)
router.post('/', TranslateController.translate);

export default router;

