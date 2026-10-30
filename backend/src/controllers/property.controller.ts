import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class PropertyController {
  /**
   * Public: Get Approved properties
   */
  public static async getProperties(req: Request, res: Response): Promise<void> {
    try {
      const {
        city,
        category,
        listingType,
        minPrice,
        maxPrice,
        bhk,
        search,
        isFeatured,
        page = '1',
        limit = '12',
      } = req.query;

      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 12;
      const skip = (pageNum - 1) * take;

      const where: any = { status: 'APPROVED' };

      if (city) {
        where.city = { contains: String(city), mode: 'insensitive' };
      }

      if (category) {
        where.category = String(category);
      }

      if (listingType) {
        where.listingType = String(listingType);
      }

      if (bhk) {
        where.bhk = String(bhk);
      }

      if (minPrice || maxPrice) {
        where.price = {};
        if (minPrice) where.price.gte = parseFloat(String(minPrice));
        if (maxPrice) where.price.lte = parseFloat(String(maxPrice));
      }

      if (isFeatured === 'true') {
        where.isFeatured = true;
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { titleEn: { contains: query, mode: 'insensitive' } },
          { titleGu: { contains: query } },
          { area: { contains: query, mode: 'insensitive' } },
          { addressEn: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, properties] = await Promise.all([
        prisma.property.count({ where }),
        prisma.property.findMany({
          where,
          orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: properties,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[PropertyController.getProperties]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch properties' });
    }
  }

  public static async getPropertyBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const property = await prisma.property.findFirst({
        where: { OR: [{ slug }, { id: slug }] },
      });

      if (!property) {
        res.status(404).json({ success: false, message: 'Property not found' });
        return;
      }

      const similarProperties = await prisma.property.findMany({
        where: {
          id: { not: property.id },
          status: 'APPROVED',
          city: property.city,
        },
        take: 3,
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({
        success: true,
        data: {
          property,
          similarProperties,
        },
      });
    } catch (error: any) {
      console.error('[PropertyController.getPropertyBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch property details' });
    }
  }

  /**
   * Public Visitor Property Submission
   * ALWAYS starts with status = PENDING
   */
  public static async submitProperty(req: Request, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = createSlug(body.titleEn);

      const property = await prisma.property.create({
        data: {
          ...body,
          titleGu: body.titleGu || body.titleEn,
          addressGu: body.addressGu || body.addressEn,
          slug,
          status: 'PENDING',
        },
      });

      res.status(201).json({
        success: true,
        message: 'Your property has been submitted successfully for verification. Our admin team will review and publish it soon.',
        data: { id: property.id },
      });
    } catch (error: any) {
      console.error('[PropertyController.submitProperty]', error);
      res.status(500).json({ success: false, message: 'Failed to submit property listing' });
    }
  }

  // -------------------------------------------------------------
  // Admin Methods (Get all including PENDING, Approve, Reject, Edit, Delete)
  // -------------------------------------------------------------
  public static async adminGetProperties(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { status, page = '1', limit = '20' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 20;
      const skip = (pageNum - 1) * take;

      const where: any = {};
      if (status) {
        where.status = String(status);
      }

      const [total, properties] = await Promise.all([
        prisma.property.count({ where }),
        prisma.property.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: properties,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[PropertyController.adminGetProperties]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch properties for admin' });
    }
  }

  public static async createProperty(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const property = await prisma.property.create({
        data: { ...body, slug },
      });

      res.status(201).json({ success: true, data: property });
    } catch (error: any) {
      console.error('[PropertyController.createProperty]', error);
      res.status(500).json({ success: false, message: 'Failed to create property' });
    }
  }

  public static async updateProperty(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const property = await prisma.property.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: property });
    } catch (error: any) {
      console.error('[PropertyController.updateProperty]', error);
      res.status(500).json({ success: false, message: 'Failed to update property' });
    }
  }

  public static async updateStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const property = await prisma.property.update({
        where: { id },
        data: { status },
      });

      res.status(200).json({ success: true, data: property });
    } catch (error: any) {
      console.error('[PropertyController.updateStatus]', error);
      res.status(500).json({ success: false, message: 'Failed to update property status' });
    }
  }

  public static async deleteProperty(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.property.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Property deleted successfully' });
    } catch (error: any) {
      console.error('[PropertyController.deleteProperty]', error);
      res.status(500).json({ success: false, message: 'Failed to delete property' });
    }
  }
}

