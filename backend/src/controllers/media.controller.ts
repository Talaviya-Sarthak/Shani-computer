import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { storageService } from '../services/storage.service';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class MediaController {
  public static async uploadFile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.file) {
        res.status(400).json({ success: false, message: 'No file provided' });
        return;
      }

      const subfolder = (req.body.subfolder as string) || 'general';
      const result = await storageService.saveFile(req.file, subfolder);

      const mediaRecord = await prisma.mediaFile.create({
        data: {
          filename: result.filename,
          originalName: result.originalName,
          mimeType: result.mimeType,
          fileSize: result.fileSize,
          fileUrl: result.fileUrl,
          storagePath: result.storagePath,
          bucketName: result.bucketName,
          uploadedBy: req.admin?.userId || null,
        },
      });

      res.status(201).json({
        success: true,
        message: 'File uploaded successfully',
        data: mediaRecord,
      });
    } catch (error: any) {
      console.error('[MediaController.uploadFile]', error);
      res.status(500).json({ success: false, message: 'Failed to upload file' });
    }
  }

  public static async getFiles(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { search, page = '1', limit = '30' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 30;
      const skip = (pageNum - 1) * take;

      const where: any = {};
      if (search) {
        where.originalName = { contains: String(search), mode: 'insensitive' };
      }

      const [total, files] = await Promise.all([
        prisma.mediaFile.count({ where }),
        prisma.mediaFile.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: files,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[MediaController.getFiles]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch media files' });
    }
  }

  public static async deleteFile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const fileRecord = await prisma.mediaFile.findUnique({ where: { id } });

      if (!fileRecord) {
        res.status(404).json({ success: false, message: 'File not found' });
        return;
      }

      await storageService.deleteFile(fileRecord.storagePath, fileRecord.bucketName);
      await prisma.mediaFile.delete({ where: { id } });

      res.status(200).json({ success: true, message: 'File deleted successfully' });
    } catch (error: any) {
      console.error('[MediaController.deleteFile]', error);
      res.status(500).json({ success: false, message: 'Failed to delete file' });
    }
  }
}

