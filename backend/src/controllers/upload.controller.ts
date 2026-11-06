import { Request, Response } from 'express';
import { StorageService } from '../services/storage.service';

export class UploadController {
  public static async uploadFile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.file) {
        res.status(400).json({
          success: false,
          message: 'No file was uploaded.',
        });
        return;
      }

      // Max size check: 15 MB
      const MAX_SIZE = 15 * 1024 * 1024;
      if (req.file.size > MAX_SIZE) {
        res.status(400).json({
          success: false,
          message: 'File size exceeds 15MB limit.',
        });
        return;
      }

      const folder = (req.body.folder as string) || 'uploads';
      const storageService = StorageService.getInstance();
      const result = await storageService.saveFile(req.file, folder);

      res.status(201).json({
        success: true,
        data: {
          fileUrl: result.fileUrl,
          originalName: result.originalName,
          filename: result.filename,
          mimeType: result.mimeType,
          fileSize: result.fileSize,
        },
      });
    } catch (error: any) {
      console.error('[UploadController.uploadFile] Error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to process file upload.',
        error: error.message,
      });
    }
  }

  public static async deleteFile(req: Request, res: Response): Promise<void> {
    try {
      const { fileUrl, storagePath, bucketName = 'shani-computer' } = req.body;
      if (!fileUrl && !storagePath) {
        res.status(400).json({ success: false, message: 'fileUrl or storagePath is required.' });
        return;
      }

      const storageService = StorageService.getInstance();
      const pathToDelete = storagePath || (fileUrl ? fileUrl.replace(/^\/uploads\//, '') : '');
      await storageService.deleteFile(pathToDelete, bucketName);

      res.status(200).json({
        success: true,
        message: 'File deleted successfully.',
      });
    } catch (error: any) {
      console.error('[UploadController.deleteFile] Error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete file.',
        error: error.message,
      });
    }
  }
}
