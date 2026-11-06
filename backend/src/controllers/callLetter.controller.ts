import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export class CallLetterController {
  public static async getCallLetters(req: Request, res: Response): Promise<void> {
    try {
      const { search, status, page = '1', limit = '20' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 20;
      const skip = (pageNum - 1) * take;

      const where: any = {};
      if (status !== 'all') {
        where.isActive = true;
      }
      if (search) {
        where.title = { contains: String(search).trim(), mode: 'insensitive' };
      }

      const [total, callLetters] = await Promise.all([
        prisma.callLetter.count({ where }),
        prisma.callLetter.findMany({
          where,
          skip,
          take,
          orderBy: { publishDate: 'desc' },
        }),
      ]);

      res.status(200).json({
        success: true,
        data: callLetters,
        meta: {
          total,
          page: pageNum,
          limit: take,
          totalPages: Math.ceil(total / take),
        },
      });
    } catch (error: any) {
      console.error('[CallLetterController.getCallLetters] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to fetch call letters', error: error.message });
    }
  }

  public static async createCallLetter(req: Request, res: Response): Promise<void> {
    try {
      const { title, publishDate, linkUrl, isActive = true } = req.body;
      if (!title || !title.trim()) {
        res.status(400).json({ success: false, message: 'Call Letter title is required.' });
        return;
      }

      const callLetter = await prisma.callLetter.create({
        data: {
          title: title.trim(),
          publishDate: publishDate ? new Date(publishDate) : new Date(),
          linkUrl: linkUrl || null,
          isActive: Boolean(isActive),
        },
      });

      res.status(201).json({ success: true, data: callLetter });
    } catch (error: any) {
      console.error('[CallLetterController.createCallLetter] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to create call letter', error: error.message });
    }
  }

  public static async updateCallLetter(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { title, publishDate, linkUrl, isActive } = req.body;

      const existing = await prisma.callLetter.findUnique({ where: { id } });
      if (!existing) {
        res.status(404).json({ success: false, message: 'Call Letter not found.' });
        return;
      }

      const callLetter = await prisma.callLetter.update({
        where: { id },
        data: {
          ...(title && { title: title.trim() }),
          publishDate: publishDate !== undefined ? new Date(publishDate) : existing.publishDate,
          linkUrl: linkUrl !== undefined ? linkUrl : existing.linkUrl,
          isActive: isActive !== undefined ? Boolean(isActive) : existing.isActive,
        },
      });

      res.status(200).json({ success: true, data: callLetter });
    } catch (error: any) {
      console.error('[CallLetterController.updateCallLetter] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to update call letter', error: error.message });
    }
  }

  public static async deleteCallLetter(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.callLetter.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Call Letter deleted successfully' });
    } catch (error: any) {
      console.error('[CallLetterController.deleteCallLetter] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to delete call letter', error: error.message });
    }
  }
}

