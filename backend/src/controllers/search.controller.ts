import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export class SearchController {
  public static async globalSearch(req: Request, res: Response): Promise<void> {
    try {
      const query = String(req.query.q || '').trim();

      if (!query || query.length < 2) {
        res.status(200).json({
          success: true,
          data: {
            govtJobs: [],
            privateJobs: [],
            schemes: [],
            services: [],
            resources: [],
            products: [],
            articles: [],
            properties: [],
          },
        });
        return;
      }

      const [
        govtJobs,
        privateJobs,
        schemes,
        services,
        resources,
        products,
        articles,
        properties,
      ] = await Promise.all([
        prisma.governmentJob.findMany({
          where: {
            isActive: true,
            OR: [
              { titleEn: { contains: query, mode: 'insensitive' } },
              { titleGu: { contains: query } },
              { organizationEn: { contains: query, mode: 'insensitive' } },
            ],
          },
          take: 5,
          select: { id: true, titleEn: true, titleGu: true, slug: true, organizationEn: true },
        }),
        prisma.privateJob.findMany({
          where: {
            isActive: true,
            OR: [
              { titleEn: { contains: query, mode: 'insensitive' } },
              { titleGu: { contains: query } },
              { companyName: { contains: query, mode: 'insensitive' } },
            ],
          },
          take: 5,
          select: { id: true, titleEn: true, titleGu: true, slug: true, companyName: true },
        }),
        prisma.governmentScheme.findMany({
          where: {
            isActive: true,
            OR: [
              { titleEn: { contains: query, mode: 'insensitive' } },
              { titleGu: { contains: query } },
            ],
          },
          take: 5,
          select: { id: true, titleEn: true, titleGu: true, slug: true },
        }),
        prisma.governmentService.findMany({
          where: {
            isActive: true,
            OR: [
              { titleEn: { contains: query, mode: 'insensitive' } },
              { titleGu: { contains: query } },
            ],
          },
          take: 5,
          select: { id: true, titleEn: true, titleGu: true, slug: true },
        }),
        prisma.educationalResource.findMany({
          where: {
            isActive: true,
            OR: [
              { titleEn: { contains: query, mode: 'insensitive' } },
              { titleGu: { contains: query } },
            ],
          },
          take: 5,
          select: { id: true, titleEn: true, titleGu: true, slug: true, subcategory: true },
        }),
        prisma.product.findMany({
          where: {
            isActive: true,
            OR: [
              { nameEn: { contains: query, mode: 'insensitive' } },
              { nameGu: { contains: query } },
            ],
          },
          take: 5,
          select: { id: true, nameEn: true, nameGu: true, slug: true, price: true },
        }),
        prisma.article.findMany({
          where: {
            isPublished: true,
            OR: [
              { titleEn: { contains: query, mode: 'insensitive' } },
              { titleGu: { contains: query } },
              { tags: { contains: query, mode: 'insensitive' } },
            ],
          },
          take: 5,
          select: { id: true, titleEn: true, titleGu: true, slug: true, authorName: true },
        }),
        prisma.property.findMany({
          where: {
            status: 'APPROVED',
            OR: [
              { titleEn: { contains: query, mode: 'insensitive' } },
              { titleGu: { contains: query } },
              { city: { contains: query, mode: 'insensitive' } },
              { area: { contains: query, mode: 'insensitive' } },
            ],
          },
          take: 5,
          select: { id: true, titleEn: true, titleGu: true, slug: true, priceDisplay: true, city: true },
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          govtJobs,
          privateJobs,
          schemes,
          services,
          resources,
          products,
          articles,
          properties,
        },
      });
    } catch (error: any) {
      console.error('[SearchController.globalSearch]', error);
      res.status(500).json({ success: false, message: 'Search failed' });
    }
  }
}

