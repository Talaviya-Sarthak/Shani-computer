import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class CategoryController {
  /**
   * Get all categories, optional filter by type
   */
  public static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const { type, activeOnly } = req.query;

      const where: any = {};
      if (type) {
        where.type = String(type);
      }
      if (activeOnly === 'true') {
        where.isActive = true;
      }

      const categories = await prisma.category.findMany({
        where,
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      });

      res.status(200).json({ success: true, data: categories });
    } catch (error: any) {
      console.error('[CategoryController.getAll]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch categories' });
    }
  }

  /**
   * Get category by ID
   */
  public static async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const category = await prisma.category.findUnique({
        where: { id },
      });

      if (!category) {
        res.status(404).json({ success: false, message: 'Category not found' });
        return;
      }

      res.status(200).json({ success: true, data: category });
    } catch (error: any) {
      console.error('[CategoryController.getById]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch category' });
    }
  }

  /**
   * Create category (Admin)
   */
  public static async create(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { type, nameEn, nameGu, slug, descriptionEn, descriptionGu, icon, sortOrder, isActive } = req.body;
      const finalSlug = slug || createSlug(nameEn);

      const category = await prisma.category.create({
        data: {
          type,
          nameEn,
          nameGu,
          slug: finalSlug,
          descriptionEn,
          descriptionGu,
          icon,
          sortOrder: sortOrder || 0,
          isActive: isActive !== undefined ? isActive : true,
        },
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'CREATE',
            entityType: 'Category',
            entityId: category.id,
            details: `Created category: ${nameEn} (${type})`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(201).json({ success: true, data: category });
    } catch (error: any) {
      console.error('[CategoryController.create]', error);
      res.status(500).json({ success: false, message: 'Failed to create category' });
    }
  }

  /**
   * Update category (Admin)
   */
  public static async update(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const data = req.body;

      const category = await prisma.category.update({
        where: { id },
        data,
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'UPDATE',
            entityType: 'Category',
            entityId: category.id,
            details: `Updated category: ${category.nameEn}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(200).json({ success: true, data: category });
    } catch (error: any) {
      console.error('[CategoryController.update]', error);
      res.status(500).json({ success: false, message: 'Failed to update category' });
    }
  }

  /**
   * Delete category (Admin)
   */
  public static async delete(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const category = await prisma.category.delete({
        where: { id },
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'DELETE',
            entityType: 'Category',
            entityId: id,
            details: `Deleted category: ${category.nameEn}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(200).json({ success: true, message: 'Category deleted successfully' });
    } catch (error: any) {
      console.error('[CategoryController.delete]', error);
      res.status(500).json({ success: false, message: 'Failed to delete category' });
    }
  }
}

