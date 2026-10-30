import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class DashboardController {
  public static async getOverview(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const [
        totalGovtJobs,
        totalPrivateJobs,
        totalSchemes,
        totalServices,
        totalEduResources,
        totalProducts,
        totalServicesBusiness,
        totalArticles,
        totalIpos,
        totalProperties,
        pendingProperties,
        totalEnquiries,
        pendingEnquiries,
        recentLogs,
      ] = await Promise.all([
        prisma.governmentJob.count(),
        prisma.privateJob.count(),
        prisma.governmentScheme.count(),
        prisma.governmentService.count(),
        prisma.educationalResource.count(),
        prisma.product.count(),
        prisma.businessService.count(),
        prisma.article.count(),
        prisma.ipoRecord.count(),
        prisma.property.count(),
        prisma.property.count({ where: { status: 'PENDING' } }),
        prisma.contactEnquiry.count(),
        prisma.contactEnquiry.count({ where: { status: 'PENDING' } }),
        prisma.adminActivityLog.findMany({
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: { admin: { select: { fullName: true, email: true } } },
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          metrics: {
            totalGovtJobs,
            totalPrivateJobs,
            totalSchemes,
            totalServices,
            totalEduResources,
            totalProducts,
            totalServicesBusiness,
            totalArticles,
            totalIpos,
            totalProperties,
            pendingProperties,
            totalEnquiries,
            pendingEnquiries,
          },
          recentLogs,
        },
      });
    } catch (error: any) {
      console.error('[DashboardController.getOverview]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch dashboard metrics' });
    }
  }
}

