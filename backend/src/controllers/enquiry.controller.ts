import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class EnquiryController {
  /**
   * Public: Submit Contact / Service Enquiry
   */
  public static async submit(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, phone, category, subject, message } = req.body;

      const enquiry = await prisma.contactEnquiry.create({
        data: {
          name,
          email: email || null,
          phone,
          category,
          subject,
          message,
          status: 'PENDING',
        },
      });

      res.status(201).json({
        success: true,
        message: 'Thank you for reaching out to Shani Computer. Our team will get back to you shortly.',
        data: { id: enquiry.id },
      });
    } catch (error: any) {
      console.error('[EnquiryController.submit]', error);
      res.status(500).json({ success: false, message: 'Failed to submit enquiry' });
    }
  }

  /**
   * Admin: List Enquiries with Filters
   */
  public static async getEnquiries(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { status, category, search, page = '1', limit = '20' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 20;
      const skip = (pageNum - 1) * take;

      const where: any = {};

      if (status) {
        where.status = String(status);
      }

      if (category) {
        where.category = String(category);
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { name: { contains: query, mode: 'insensitive' } },
          { phone: { contains: query } },
          { subject: { contains: query, mode: 'insensitive' } },
          { message: { contains: query, mode: 'insensitive' } },
        ];
      }

      const [total, enquiries] = await Promise.all([
        prisma.contactEnquiry.count({ where }),
        prisma.contactEnquiry.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip,
          take,
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          items: enquiries,
          pagination: {
            total,
            page: pageNum,
            limit: take,
            totalPages: Math.ceil(total / take),
          },
        },
      });
    } catch (error: any) {
      console.error('[EnquiryController.getEnquiries]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch enquiries' });
    }
  }

  /**
   * Admin: Update status and notes
   */
  public static async updateStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { status, adminNotes } = req.body;

      const enquiry = await prisma.contactEnquiry.update({
        where: { id },
        data: {
          status,
          ...(adminNotes !== undefined && { adminNotes }),
        },
      });

      res.status(200).json({ success: true, data: enquiry });
    } catch (error: any) {
      console.error('[EnquiryController.updateStatus]', error);
      res.status(500).json({ success: false, message: 'Failed to update enquiry' });
    }
  }

  /**
   * Admin: Delete enquiry
   */
  public static async deleteEnquiry(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.contactEnquiry.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'Enquiry deleted' });
    } catch (error: any) {
      console.error('[EnquiryController.deleteEnquiry]', error);
      res.status(500).json({ success: false, message: 'Failed to delete enquiry' });
    }
  }
}

