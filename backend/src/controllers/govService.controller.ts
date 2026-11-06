import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

const isUuid = (value: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

export class GovServiceController {
  // -------------------------------------------------------------
  // Government Services (PAN, Passport, Ration, Certificates)
  // -------------------------------------------------------------
  public static async getServices(req: Request, res: Response): Promise<void> {
    try {
      const { search, categoryId, isFeatured, page = '1', limit = '12' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 12;
      const skip = (pageNum - 1) * take;

      const where: any = { isActive: true };

      if (isFeatured === 'true') {
        where.isFeatured = true;
      }

      if (categoryId) {
        where.categoryId = String(categoryId);
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { titleEn: { contains: query, mode: 'insensitive' } },
          { titleGu: { contains: query } },
          { descriptionEn: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, services] = await Promise.all([
        prisma.governmentService.count({ where }),
        prisma.governmentService.findMany({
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
          items: services,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[GovServiceController.getServices]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch government services' });
    }
  }

  public static async getServiceBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const service = await prisma.governmentService.findFirst({
        where: isUuid(slug) ? { OR: [{ slug }, { id: slug }] } : { slug },
        include: { category: true },
      });

      if (!service) {
        res.status(404).json({ success: false, message: 'Government service not found' });
        return;
      }

      const relatedServices = await prisma.governmentService.findMany({
        where: {
          id: { not: service.id },
          isActive: true,
          ...(service.categoryId && { categoryId: service.categoryId }),
        },
        take: 4,
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({
        success: true,
        data: {
          service,
          relatedServices,
        },
      });
    } catch (error: any) {
      console.error('[GovServiceController.getServiceBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch service details' });
    }
  }

  public static async createService(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const service = await prisma.governmentService.create({
        data: { ...body, slug },
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'CREATE',
            entityType: 'GovernmentService',
            entityId: service.id,
            details: `Created service: ${service.titleEn}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(201).json({ success: true, data: service });
    } catch (error: any) {
      console.error('[GovServiceController.createService]', error);
      res.status(500).json({ success: false, message: 'Failed to create service' });
    }
  }

  public static async updateService(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const service = await prisma.governmentService.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: service });
    } catch (error: any) {
      console.error('[GovServiceController.updateService]', error);
      res.status(500).json({ success: false, message: 'Failed to update service' });
    }
  }

  public static async deleteService(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.governmentService.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Service deleted successfully' });
    } catch (error: any) {
      console.error('[GovServiceController.deleteService]', error);
      res.status(500).json({ success: false, message: 'Failed to delete service' });
    }
  }

  // -------------------------------------------------------------
  // Government Schemes (MYSY, Samras, Welfare, Agriculture)
  // -------------------------------------------------------------
  public static async getSchemes(req: Request, res: Response): Promise<void> {
    try {
      const { search, categoryId, isFeatured, page = '1', limit = '12' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 12;
      const skip = (pageNum - 1) * take;

      const where: any = { isActive: true, status: 'PUBLISHED' };

      if (isFeatured === 'true') {
        where.isFeatured = true;
      }

      if (categoryId) {
        where.categoryId = String(categoryId);
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { titleEn: { contains: query, mode: 'insensitive' } },
          { titleGu: { contains: query } },
          { descriptionEn: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, schemes] = await Promise.all([
        prisma.governmentScheme.count({ where }),
        prisma.governmentScheme.findMany({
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
          items: schemes,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[GovServiceController.getSchemes]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch government schemes' });
    }
  }

  public static async getSchemeBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const scheme = await prisma.governmentScheme.findFirst({
        where: isUuid(slug) ? { OR: [{ slug }, { id: slug }] } : { slug },
        include: { category: true },
      });

      if (!scheme) {
        res.status(404).json({ success: false, message: 'Government scheme not found' });
        return;
      }

      const relatedSchemes = await prisma.governmentScheme.findMany({
        where: {
          id: { not: scheme.id },
          isActive: true,
          ...(scheme.categoryId && { categoryId: scheme.categoryId }),
        },
        take: 4,
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({
        success: true,
        data: {
          scheme,
          relatedSchemes,
        },
      });
    } catch (error: any) {
      console.error('[GovServiceController.getSchemeBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch scheme details' });
    }
  }

  public static async createScheme(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const scheme = await prisma.governmentScheme.create({
        data: {
          ...body,
          slug,
          publicationDate: body.publicationDate ? new Date(body.publicationDate) : new Date(),
        },
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'CREATE',
            entityType: 'GovernmentScheme',
            entityId: scheme.id,
            details: `Created scheme: ${scheme.titleEn}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(201).json({ success: true, data: scheme });
    } catch (error: any) {
      console.error('[GovServiceController.createScheme]', error);
      res.status(500).json({ success: false, message: 'Failed to create scheme' });
    }
  }

  public static async updateScheme(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const scheme = await prisma.governmentScheme.update({
        where: { id },
        data: {
          ...req.body,
          ...(req.body.publicationDate !== undefined && {
            publicationDate: req.body.publicationDate ? new Date(req.body.publicationDate) : new Date(),
          }),
        },
      });

      res.status(200).json({ success: true, data: scheme });
    } catch (error: any) {
      console.error('[GovServiceController.updateScheme]', error);
      res.status(500).json({ success: false, message: 'Failed to update scheme' });
    }
  }

  public static async deleteScheme(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.governmentScheme.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Scheme deleted successfully' });
    } catch (error: any) {
      console.error('[GovServiceController.deleteScheme]', error);
      res.status(500).json({ success: false, message: 'Failed to delete scheme' });
    }
  }
}
