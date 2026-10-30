import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class EducationController {
  // -------------------------------------------------------------
  // Educational Resources (CCC, Tutorials, Books, Competitive)
  // -------------------------------------------------------------
  public static async getResources(req: Request, res: Response): Promise<void> {
    try {
      const { subcategory, categoryId, language, search, isFeatured, page = '1', limit = '12' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 12;
      const skip = (pageNum - 1) * take;

      const where: any = { isActive: true };

      if (subcategory) {
        where.subcategory = String(subcategory);
      }

      if (categoryId) {
        where.categoryId = String(categoryId);
      }

      if (language) {
        where.language = String(language);
      }

      if (isFeatured === 'true') {
        where.isFeatured = true;
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { titleEn: { contains: query, mode: 'insensitive' } },
          { titleGu: { contains: query } },
          { descriptionEn: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, resources] = await Promise.all([
        prisma.educationalResource.count({ where }),
        prisma.educationalResource.findMany({
          where,
          include: { category: true },
          orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: resources,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[EducationController.getResources]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch educational resources' });
    }
  }

  public static async getResourceBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const resource = await prisma.educationalResource.findFirst({
        where: { OR: [{ slug }, { id: slug }] },
        include: { category: true },
      });

      if (!resource) {
        res.status(404).json({ success: false, message: 'Resource not found' });
        return;
      }

      res.status(200).json({ success: true, data: resource });
    } catch (error: any) {
      console.error('[EducationController.getResourceBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch resource' });
    }
  }

  public static async createResource(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const resource = await prisma.educationalResource.create({
        data: { ...body, slug },
      });

      res.status(201).json({ success: true, data: resource });
    } catch (error: any) {
      console.error('[EducationController.createResource]', error);
      res.status(500).json({ success: false, message: 'Failed to create resource' });
    }
  }

  public static async updateResource(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const resource = await prisma.educationalResource.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: resource });
    } catch (error: any) {
      console.error('[EducationController.updateResource]', error);
      res.status(500).json({ success: false, message: 'Failed to update resource' });
    }
  }

  public static async deleteResource(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.educationalResource.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Resource deleted successfully' });
    } catch (error: any) {
      console.error('[EducationController.deleteResource]', error);
      res.status(500).json({ success: false, message: 'Failed to delete resource' });
    }
  }

  // -------------------------------------------------------------
  // Gujarat Universities
  // -------------------------------------------------------------
  public static async getUniversities(req: Request, res: Response): Promise<void> {
    try {
      const { search } = req.query;
      const where: any = { isActive: true };

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { nameEn: { contains: query, mode: 'insensitive' } },
          { nameGu: { contains: query } },
          { locationEn: { contains: query, mode: 'insensitive' } },
          { locationGu: { contains: query } },
        ];
      }

      const universities = await prisma.university.findMany({
        where,
        orderBy: { nameEn: 'asc' },
      });

      res.status(200).json({ success: true, data: universities });
    } catch (error: any) {
      console.error('[EducationController.getUniversities]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch universities' });
    }
  }

  public static async createUniversity(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.nameEn);

      const university = await prisma.university.create({
        data: { ...body, slug },
      });

      res.status(201).json({ success: true, data: university });
    } catch (error: any) {
      console.error('[EducationController.createUniversity]', error);
      res.status(500).json({ success: false, message: 'Failed to create university' });
    }
  }

  public static async updateUniversity(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const university = await prisma.university.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: university });
    } catch (error: any) {
      console.error('[EducationController.updateUniversity]', error);
      res.status(500).json({ success: false, message: 'Failed to update university' });
    }
  }

  public static async deleteUniversity(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.university.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'University deleted successfully' });
    } catch (error: any) {
      console.error('[EducationController.deleteUniversity]', error);
      res.status(500).json({ success: false, message: 'Failed to delete university' });
    }
  }

  // -------------------------------------------------------------
  // Gujarati Newspapers
  // -------------------------------------------------------------
  public static async getNewspapers(req: Request, res: Response): Promise<void> {
    try {
      const newspapers = await prisma.newspaper.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
      });

      res.status(200).json({ success: true, data: newspapers });
    } catch (error: any) {
      console.error('[EducationController.getNewspapers]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch newspapers' });
    }
  }

  public static async createNewspaper(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const newspaper = await prisma.newspaper.create({
        data: body,
      });

      res.status(201).json({ success: true, data: newspaper });
    } catch (error: any) {
      console.error('[EducationController.createNewspaper]', error);
      res.status(500).json({ success: false, message: 'Failed to create newspaper' });
    }
  }

  public static async updateNewspaper(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const newspaper = await prisma.newspaper.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: newspaper });
    } catch (error: any) {
      console.error('[EducationController.updateNewspaper]', error);
      res.status(500).json({ success: false, message: 'Failed to update newspaper' });
    }
  }

  public static async deleteNewspaper(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.newspaper.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Newspaper deleted successfully' });
    } catch (error: any) {
      console.error('[EducationController.deleteNewspaper]', error);
      res.status(500).json({ success: false, message: 'Failed to delete newspaper' });
    }
  }
}

