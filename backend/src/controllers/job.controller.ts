import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

const isUuid = (value: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

export class JobController {
  // -------------------------------------------------------------
  // Government Jobs
  // -------------------------------------------------------------
  public static async getGovtJobs(req: Request, res: Response): Promise<void> {
    try {
      const {
        search,
        categoryId,
        qualification,
        location,
        isFeatured,
        status, // 'active', 'upcoming', 'expired', 'all'
        page = '1',
        limit = '10',
      } = req.query;

      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 10;
      const skip = (pageNum - 1) * take;

      const where: any = {};

      if (status !== 'all') {
        where.status = 'PUBLISHED';
        where.isActive = true;
      }

      const now = new Date();
      if (status === 'upcoming') {
        where.startDate = { gt: now };
      } else if (status === 'expired') {
        where.endDate = { lt: now };
      } else if (status === 'active') {
        where.OR = [
          { endDate: null },
          { endDate: { gte: now } }
        ];
      }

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
          { organizationEn: { contains: query, mode: 'insensitive' } },
          { organizationGu: { contains: query } },
          { descriptionEn: { contains: query, mode: 'insensitive' } },
        ];
      }

      if (qualification) {
        const qual = String(qualification);
        where.OR = [
          { qualificationEn: { contains: qual, mode: 'insensitive' } },
          { qualificationGu: { contains: qual } },
        ];
      }

      if (location) {
        where.OR = [
          { locationEn: { contains: String(location), mode: 'insensitive' } },
          { locationGu: { contains: String(location) } },
        ];
      }

      const [total, jobs] = await Promise.all([
        prisma.governmentJob.count({ where }),
        prisma.governmentJob.findMany({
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
          items: jobs,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[JobController.getGovtJobs]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch government jobs' });
    }
  }

  public static async getGovtJobBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const job = await prisma.governmentJob.findFirst({
        where: isUuid(slug) ? { OR: [{ slug }, { id: slug }] } : { slug },
        include: { category: true },
      });

      if (!job) {
        res.status(404).json({ success: false, message: 'Job not found' });
        return;
      }

      // Fetch related jobs in same category
      const relatedJobs = await prisma.governmentJob.findMany({
        where: {
          categoryId: job.categoryId,
          id: { not: job.id },
          isActive: true,
        },
        take: 4,
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({
        success: true,
        data: {
          job,
          relatedJobs,
        },
      });
    } catch (error: any) {
      console.error('[JobController.getGovtJobBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch job details' });
    }
  }

  public static async createGovtJob(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const job = await prisma.governmentJob.create({
        data: {
          ...body,
          slug,
          publicationDate: body.publicationDate ? new Date(body.publicationDate) : new Date(),
          startDate: body.startDate ? new Date(body.startDate) : null,
          endDate: body.endDate ? new Date(body.endDate) : null,
        },
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'CREATE',
            entityType: 'GovernmentJob',
            entityId: job.id,
            details: `Created job: ${job.titleEn}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(201).json({ success: true, data: job });
    } catch (error: any) {
      console.error('[JobController.createGovtJob]', error);
      res.status(500).json({ success: false, message: 'Failed to create government job' });
    }
  }

  public static async updateGovtJob(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const body = req.body;

      const job = await prisma.governmentJob.update({
        where: { id },
        data: {
          ...body,
          ...(body.startDate !== undefined && {
            startDate: body.startDate ? new Date(body.startDate) : null,
          }),
          ...(body.endDate !== undefined && {
            endDate: body.endDate ? new Date(body.endDate) : null,
          }),
          ...(body.publicationDate !== undefined && {
            publicationDate: body.publicationDate ? new Date(body.publicationDate) : new Date(),
          }),
        },
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'UPDATE',
            entityType: 'GovernmentJob',
            entityId: job.id,
            details: `Updated job: ${job.titleEn}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(200).json({ success: true, data: job });
    } catch (error: any) {
      console.error('[JobController.updateGovtJob]', error);
      res.status(500).json({ success: false, message: 'Failed to update government job' });
    }
  }

  public static async deleteGovtJob(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.governmentJob.delete({ where: { id } });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'DELETE',
            entityType: 'GovernmentJob',
            entityId: id,
            details: `Deleted job ID: ${id}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(200).json({ success: true, message: 'Job deleted successfully' });
    } catch (error: any) {
      console.error('[JobController.deleteGovtJob]', error);
      res.status(500).json({ success: false, message: 'Failed to delete government job' });
    }
  }

  // -------------------------------------------------------------
  // Private Jobs
  // -------------------------------------------------------------
  public static async getPrivateJobs(req: Request, res: Response): Promise<void> {
    try {
      const { search, location, isFeatured, status, page = '1', limit = '10' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 10;
      const skip = (pageNum - 1) * take;

      const where: any = {};
      if (status !== 'all') {
        where.status = 'PUBLISHED';
        where.isActive = true;
      }

      if (isFeatured === 'true') {
        where.isFeatured = true;
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { titleEn: { contains: query, mode: 'insensitive' } },
          { titleGu: { contains: query } },
          { companyName: { contains: query, mode: 'insensitive' } },
        ];
      }

      if (location) {
        where.OR = [
          { locationEn: { contains: String(location), mode: 'insensitive' } },
          { locationGu: { contains: String(location) } },
        ];
      }

      const [total, jobs] = await Promise.all([
        prisma.privateJob.count({ where }),
        prisma.privateJob.findMany({
          where,
          orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: jobs,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[JobController.getPrivateJobs]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch private jobs' });
    }
  }

  public static async createPrivateJob(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(`${body.titleEn}-${body.companyName}`);

      const job = await prisma.privateJob.create({
        data: {
          ...body,
          slug,
          publicationDate: body.publicationDate ? new Date(body.publicationDate) : new Date(),
        },
      });

      res.status(201).json({ success: true, data: job });
    } catch (error: any) {
      console.error('[JobController.createPrivateJob]', error);
      res.status(500).json({ success: false, message: 'Failed to create private job' });
    }
  }

    public static async getPrivateJobBySlug(req: Request, res: Response): Promise<void> {
      try {
        const { slug } = req.params;
        const job = await prisma.privateJob.findFirst({
          where: {
            ...(isUuid(slug) ? { OR: [{ slug }, { id: slug }] } : { slug }),
            status: 'PUBLISHED',
            isActive: true,
          },
        });

        if (!job) {
          res.status(404).json({ success: false, message: 'Private job not found' });
          return;
        }

        res.status(200).json({ success: true, data: job });
      } catch (error: any) {
        console.error('[JobController.getPrivateJobBySlug]', error);
        res.status(500).json({ success: false, message: 'Failed to fetch private job details' });
      }
    }

  public static async updatePrivateJob(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const job = await prisma.privateJob.update({
        where: { id },
        data: {
          ...req.body,
          ...(req.body.publicationDate !== undefined && {
            publicationDate: req.body.publicationDate ? new Date(req.body.publicationDate) : new Date(),
          }),
        },
      });

      res.status(200).json({ success: true, data: job });
    } catch (error: any) {
      console.error('[JobController.updatePrivateJob]', error);
      res.status(500).json({ success: false, message: 'Failed to update private job' });
    }
  }

  public static async deletePrivateJob(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.privateJob.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Private job deleted successfully' });
    } catch (error: any) {
      console.error('[JobController.deletePrivateJob]', error);
      res.status(500).json({ success: false, message: 'Failed to delete private job' });
    }
  }

  // -------------------------------------------------------------
  // Career Updates (Results, Admit Cards, Answer Keys, Schedules)
  // -------------------------------------------------------------
  public static async getCareerUpdates(req: Request, res: Response): Promise<void> {
    try {
      const { type, page = '1', limit = '15' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 15;
      const skip = (pageNum - 1) * take;

      const where: any = { isActive: true };
      if (type) {
        where.type = String(type);
      }

      const [total, updates] = await Promise.all([
        prisma.careerUpdate.count({ where }),
        prisma.careerUpdate.findMany({
          where,
          orderBy: { publishDate: 'desc' },
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: updates,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[JobController.getCareerUpdates]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch career updates' });
    }
  }

  public static async createCareerUpdate(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const update = await prisma.careerUpdate.create({
        data: {
          ...body,
          slug,
          publishDate: body.publishDate ? new Date(body.publishDate) : new Date(),
        },
      });

      res.status(201).json({ success: true, data: update });
    } catch (error: any) {
      console.error('[JobController.createCareerUpdate]', error);
      res.status(500).json({ success: false, message: 'Failed to create career update' });
    }
  }

  public static async updateCareerUpdate(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const update = await prisma.careerUpdate.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: update });
    } catch (error: any) {
      console.error('[JobController.updateCareerUpdate]', error);
      res.status(500).json({ success: false, message: 'Failed to update career update' });
    }
  }

  public static async deleteCareerUpdate(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.careerUpdate.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Career update deleted successfully' });
    } catch (error: any) {
      console.error('[JobController.deleteCareerUpdate]', error);
      res.status(500).json({ success: false, message: 'Failed to delete career update' });
    }
  }
}
