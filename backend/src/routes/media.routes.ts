import { Router } from 'express';
import multer from 'multer';
import { MediaController } from '../controllers/media.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

// Configure multer memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 15 * 1024 * 1024, // 15MB limit
  },
  fileFilter: (_req, file, cb) => {
    // Allowed mime types: images and documents
    const allowed = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/svg+xml',
      'image/gif',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images and PDF/Office documents are supported.'));
    }
  },
});

router.get('/', authenticateJWT, authorizeRole('SUPER_ADMIN', 'ADMIN'), MediaController.getFiles);
router.post(
  '/upload',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  upload.single('file'),
  MediaController.uploadFile
);
router.delete('/:id', authenticateJWT, authorizeRole('SUPER_ADMIN'), MediaController.deleteFile);

export default router;

