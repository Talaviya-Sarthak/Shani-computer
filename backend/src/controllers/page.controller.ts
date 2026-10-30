import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class PageController {
  public static async getPages(req: Request, res: Response): Promise<void> {
    try {
      const pages = await prisma.dynamicPage.findMany({
        orderBy: { createdAt: 'desc' },
      });
      res.status(200).json({ success: true, data: pages });
    } catch (error: any) {
      console.error('[PageController.getPages]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch pages' });
    }
  }

  public static async getPageBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const page = await prisma.dynamicPage.findUnique({
        where: { slug },
      });

      if (!page) {
        res.status(404).json({ success: false, message: 'Page not found' });
        return;
      }

      res.status(200).json({ success: true, data: page });
    } catch (error: any) {
      console.error('[PageController.getPageBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch page' });
    }
  }

  public static async createPage(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const page = await prisma.dynamicPage.create({
        data: { ...body, slug },
      });

      res.status(201).json({ success: true, data: page });
    } catch (error: any) {
      console.error('[PageController.createPage]', error);
      res.status(500).json({ success: false, message: 'Failed to create page' });
    }
  }

  public static async updatePage(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const page = await prisma.dynamicPage.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: page });
    } catch (error: any) {
      console.error('[PageController.updatePage]', error);
      res.status(500).json({ success: false, message: 'Failed to update page' });
    }
  }

  public static async deletePage(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.dynamicPage.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Page deleted successfully' });
    } catch (error: any) {
      console.error('[PageController.deletePage]', error);
      res.status(500).json({ success: false, message: 'Failed to delete page' });
    }
  }
}

