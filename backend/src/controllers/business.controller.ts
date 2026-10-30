import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class BusinessController {
  // -------------------------------------------------------------
  // Computer Repair & Maintenance Services
  // -------------------------------------------------------------
  public static async getServices(req: Request, res: Response): Promise<void> {
    try {
      const services = await prisma.businessService.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'asc' },
      });

      res.status(200).json({ success: true, data: services });
    } catch (error: any) {
      console.error('[BusinessController.getServices]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch business services' });
    }
  }

  public static async getServiceBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const service = await prisma.businessService.findFirst({
        where: { OR: [{ slug }, { id: slug }] },
      });

      if (!service) {
        res.status(404).json({ success: false, message: 'Service not found' });
        return;
      }

      res.status(200).json({ success: true, data: service });
    } catch (error: any) {
      console.error('[BusinessController.getServiceBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch service' });
    }
  }

  public static async createService(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const service = await prisma.businessService.create({
        data: { ...body, slug },
      });

      res.status(201).json({ success: true, data: service });
    } catch (error: any) {
      console.error('[BusinessController.createService]', error);
      res.status(500).json({ success: false, message: 'Failed to create service' });
    }
  }

  public static async updateService(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const service = await prisma.businessService.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: service });
    } catch (error: any) {
      console.error('[BusinessController.updateService]', error);
      res.status(500).json({ success: false, message: 'Failed to update service' });
    }
  }

  public static async deleteService(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.businessService.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Service deleted successfully' });
    } catch (error: any) {
      console.error('[BusinessController.deleteService]', error);
      res.status(500).json({ success: false, message: 'Failed to delete service' });
    }
  }

  // -------------------------------------------------------------
  // Product Catalogue
  // -------------------------------------------------------------
  public static async getProducts(req: Request, res: Response): Promise<void> {
    try {
      const { categoryId, availability, isFeatured, search, page = '1', limit = '12' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 12;
      const skip = (pageNum - 1) * take;

      const where: any = { isActive: true };

      if (categoryId) {
        where.categoryId = String(categoryId);
      }

      if (availability) {
        where.availability = String(availability);
      }

      if (isFeatured === 'true') {
        where.isFeatured = true;
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { nameEn: { contains: query, mode: 'insensitive' } },
          { nameGu: { contains: query } },
          { descriptionEn: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, products] = await Promise.all([
        prisma.product.count({ where }),
        prisma.product.findMany({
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
          items: products,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[BusinessController.getProducts]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch products' });
    }
  }

  public static async getProductBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const product = await prisma.product.findFirst({
        where: { OR: [{ slug }, { id: slug }] },
        include: { category: true },
      });

      if (!product) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }

      const relatedProducts = await prisma.product.findMany({
        where: {
          id: { not: product.id },
          isActive: true,
          ...(product.categoryId && { categoryId: product.categoryId }),
        },
        take: 4,
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({
        success: true,
        data: {
          product,
          relatedProducts,
        },
      });
    } catch (error: any) {
      console.error('[BusinessController.getProductBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch product' });
    }
  }

  public static async createProduct(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.nameEn);

      const product = await prisma.product.create({
        data: { ...body, slug },
      });

      res.status(201).json({ success: true, data: product });
    } catch (error: any) {
      console.error('[BusinessController.createProduct]', error);
      res.status(500).json({ success: false, message: 'Failed to create product' });
    }
  }

  public static async updateProduct(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const product = await prisma.product.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: product });
    } catch (error: any) {
      console.error('[BusinessController.updateProduct]', error);
      res.status(500).json({ success: false, message: 'Failed to update product' });
    }
  }

  public static async deleteProduct(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.product.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Product deleted successfully' });
    } catch (error: any) {
      console.error('[BusinessController.deleteProduct]', error);
      res.status(500).json({ success: false, message: 'Failed to delete product' });
    }
  }
}

