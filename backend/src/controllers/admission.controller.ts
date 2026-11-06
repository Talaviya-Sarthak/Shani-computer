import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';

export class AdmissionController {
  public static async getAdmissions(req: Request, res: Response): Promise<void> {
    try {
      const { search, isFeatured, status, page = '1', limit = '10' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 10;
      const skip = (pageNum - 1) * take;

      const where: any = {};
      if (status !== 'all') {
        where.isActive = true;
        where.status = 'PUBLISHED';
      }
      if (isFeatured === 'true') {
        where.isFeatured = true;
      }
      if (search) {
        const query = String(search).trim();
        where.OR = [
          { title: { contains: query, mode: 'insensitive' } },
          { instituteName: { contains: query, mode: 'insensitive' } },
          { courses: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, admissions] = await Promise.all([
        prisma.admission.count({ where }),
        prisma.admission.findMany({
          where,
          skip,
          take,
          orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        }),
      ]);

      res.status(200).json({
        success: true,
        data: admissions,
        meta: {
          total,
          page: pageNum,
          limit: take,
          totalPages: Math.ceil(total / take),
        },
      });
    } catch (error: any) {
      console.error('[AdmissionController.getAdmissions] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to fetch admissions', error: error.message });
    }
  }

  public static async getAdmissionBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const admission = await prisma.admission.findUnique({
        where: { slug },
      });

      if (!admission || !admission.isActive || admission.status !== 'PUBLISHED') {
        res.status(404).json({ success: false, message: 'Admission not found' });
        return;
      }

      res.status(200).json({ success: true, data: admission });
    } catch (error: any) {
      console.error('[AdmissionController.getAdmissionBySlug] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to fetch admission', error: error.message });
    }
  }

  public static async createAdmission(req: Request, res: Response): Promise<void> {
    try {
      const {
        title,
        instituteName,
        courses,
        eligibility,
        description,
        applyUrl,
        notificationUrl,
        startDate,
        endDate,
        imageUrl,
        shortDescription,
        detailedDescription,
        publicationDate,
        status = 'DRAFT',
        isFeatured = false,
        isActive = true,
      } = req.body;

      if (!title || !description) {
        res.status(400).json({ success: false, message: 'Title and description are required.' });
        return;
      }

      let slug = createSlug(title);
      const existing = await prisma.admission.findUnique({ where: { slug } });
      if (existing) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }

      const admission = await prisma.admission.create({
        data: {
          title,
          slug,
          instituteName: instituteName || null,
          courses: courses || null,
          eligibility: eligibility || null,
          description,
          applyUrl: applyUrl || null,
          notificationUrl: notificationUrl || null,
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
          imageUrl: imageUrl || null,
          shortDescription: shortDescription || null,
          detailedDescription: detailedDescription || description,
          publicationDate: publicationDate ? new Date(publicationDate) : new Date(),
          status,
          isFeatured: Boolean(isFeatured),
          isActive: Boolean(isActive),
        },
      });

      res.status(201).json({ success: true, data: admission });
    } catch (error: any) {
      console.error('[AdmissionController.createAdmission] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to create admission', error: error.message });
    }
  }

  public static async updateAdmission(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const {
        title,
        instituteName,
        courses,
        eligibility,
        description,
        applyUrl,
        notificationUrl,
        startDate,
        endDate,
        imageUrl,
        shortDescription,
        detailedDescription,
        publicationDate,
        status,
        isFeatured,
        isActive,
      } = req.body;

      const existing = await prisma.admission.findUnique({ where: { id } });
      if (!existing) {
        res.status(404).json({ success: false, message: 'Admission not found' });
        return;
      }

      const admission = await prisma.admission.update({
        where: { id },
        data: {
          ...(title && { title }),
          instituteName: instituteName !== undefined ? instituteName : existing.instituteName,
          courses: courses !== undefined ? courses : existing.courses,
          eligibility: eligibility !== undefined ? eligibility : existing.eligibility,
          ...(description && { description }),
          applyUrl: applyUrl !== undefined ? applyUrl : existing.applyUrl,
          notificationUrl: notificationUrl !== undefined ? notificationUrl : existing.notificationUrl,
          startDate: startDate !== undefined ? (startDate ? new Date(startDate) : null) : existing.startDate,
          endDate: endDate !== undefined ? (endDate ? new Date(endDate) : null) : existing.endDate,
          imageUrl: imageUrl !== undefined ? imageUrl : existing.imageUrl,
          shortDescription: shortDescription !== undefined ? shortDescription : existing.shortDescription,
          detailedDescription: detailedDescription !== undefined ? detailedDescription : existing.detailedDescription,
          ...(publicationDate !== undefined && {
            publicationDate: publicationDate ? new Date(publicationDate) : new Date(),
          }),
          status: status !== undefined ? status : existing.status,
          isFeatured: isFeatured !== undefined ? Boolean(isFeatured) : existing.isFeatured,
          isActive: isActive !== undefined ? Boolean(isActive) : existing.isActive,
        },
      });

      res.status(200).json({ success: true, data: admission });
    } catch (error: any) {
      console.error('[AdmissionController.updateAdmission] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to update admission', error: error.message });
    }
  }

  public static async deleteAdmission(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.admission.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Admission deleted successfully' });
    } catch (error: any) {
      console.error('[AdmissionController.deleteAdmission] Error:', error);
      res.status(500).json({ success: false, message: 'Failed to delete admission', error: error.message });
    }
  }
}
