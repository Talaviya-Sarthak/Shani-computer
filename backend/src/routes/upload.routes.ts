import { Router } from 'express';
import multer from 'multer';
import { UploadController } from '../controllers/upload.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 15 * 1024 * 1024, // 15MB
  },
  fileFilter: (_req, file, cb) => {
    const allowedMimes = [
      'image/jpeg',
      'image/jpg',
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

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: JPG, PNG, WEBP, SVG, GIF, PDF, DOC, XLS'));
    }
  },
});

// Direct single file upload endpoint
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN', 'EDITOR'),
  upload.single('file'),
  UploadController.uploadFile
);

// Delete uploaded file endpoint
router.post(
  '/delete',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  UploadController.deleteFile
);

export default router;

