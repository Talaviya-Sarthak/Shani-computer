import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { createSlug } from '../utils/slugify';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class ArticleController {
  public static async getArticles(req: Request, res: Response): Promise<void> {
    try {
      const { categoryId, isFeatured, search, page = '1', limit = '10' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 10;
      const skip = (pageNum - 1) * take;

      const where: any = { isPublished: true };

      if (categoryId) {
        where.categoryId = String(categoryId);
      }

      if (isFeatured === 'true') {
        where.isFeatured = true;
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { titleEn: { contains: query, mode: 'insensitive' } },
          { titleGu: { contains: query } },
          { summaryEn: { contains: query, mode: 'insensitive' } },
          { tags: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, articles] = await Promise.all([
        prisma.article.count({ where }),
        prisma.article.findMany({
          where,
          include: { category: true },
          orderBy: [{ isFeatured: 'desc' }, { publishedAt: 'desc' }],
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: articles,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[ArticleController.getArticles]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch articles' });
    }
  }

  public static async getArticleBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const article = await prisma.article.findFirst({
        where: { OR: [{ slug }, { id: slug }] },
        include: { category: true },
      });

      if (!article) {
        res.status(404).json({ success: false, message: 'Article not found' });
        return;
      }

      // Increment view count asynchronously
      prisma.article.update({
        where: { id: article.id },
        data: { viewCount: { increment: 1 } },
      }).catch((e) => console.error('Error incrementing view count:', e));

      const relatedArticles = await prisma.article.findMany({
        where: {
          id: { not: article.id },
          isPublished: true,
          ...(article.categoryId && { categoryId: article.categoryId }),
        },
        take: 3,
        orderBy: { publishedAt: 'desc' },
      });

      res.status(200).json({
        success: true,
        data: {
          article: { ...article, viewCount: article.viewCount + 1 },
          relatedArticles,
        },
      });
    } catch (error: any) {
      console.error('[ArticleController.getArticleBySlug]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch article details' });
    }
  }

  public static async createArticle(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const slug = body.slug || createSlug(body.titleEn);

      const article = await prisma.article.create({
        data: {
          ...body,
          slug,
          publishedAt: body.publishedAt ? new Date(body.publishedAt) : new Date(),
        },
      });

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'CREATE',
            entityType: 'Article',
            entityId: article.id,
            details: `Created article: ${article.titleEn}`,
            ipAddress: req.ip,
          },
        });
      }

      res.status(201).json({ success: true, data: article });
    } catch (error: any) {
      console.error('[ArticleController.createArticle]', error);
      res.status(500).json({ success: false, message: 'Failed to create article' });
    }
  }

  public static async updateArticle(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const article = await prisma.article.update({
        where: { id },
        data: req.body,
      });

      res.status(200).json({ success: true, data: article });
    } catch (error: any) {
      console.error('[ArticleController.updateArticle]', error);
      res.status(500).json({ success: false, message: 'Failed to update article' });
    }
  }

  public static async deleteArticle(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.article.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Article deleted successfully' });
    } catch (error: any) {
      console.error('[ArticleController.deleteArticle]', error);
      res.status(500).json({ success: false, message: 'Failed to delete article' });
    }
  }
}

