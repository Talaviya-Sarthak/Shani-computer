import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class IpoController {
  public static async getIpos(req: Request, res: Response): Promise<void> {
    try {
      const { status, ipoType, search } = req.query;
      const where: any = {};

      if (status) {
        where.status = String(status);
      }

      if (ipoType) {
        where.ipoType = String(ipoType);
      }

      if (search) {
        const query = String(search).trim();
        where.OR = [
          { companyName: { contains: query, mode: 'insensitive' } },
          { symbol: { contains: query, mode: 'insensitive' } },
        ];
      }

      const ipos = await prisma.ipoRecord.findMany({
        where,
        orderBy: [{ openDate: 'desc' }, { createdAt: 'desc' }],
      });

      res.status(200).json({ success: true, data: ipos });
    } catch (error: any) {
      console.error('[IpoController.getIpos]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch IPOs' });
    }
  }

  public static async getIpoById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const ipo = await prisma.ipoRecord.findUnique({
        where: { id },
      });

      if (!ipo) {
        res.status(404).json({ success: false, message: 'IPO not found' });
        return;
      }

      res.status(200).json({ success: true, data: ipo });
    } catch (error: any) {
      console.error('[IpoController.getIpoById]', error);
      res.status(500).json({ success: false, message: 'Failed to fetch IPO' });
    }
  }

  public static async createIpo(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const body = req.body;
      const ipo = await prisma.ipoRecord.create({
        data: {
          ...body,
          openDate: body.openDate ? new Date(body.openDate) : null,
          closeDate: body.closeDate ? new Date(body.closeDate) : null,
          allotmentDate: body.allotmentDate ? new Date(body.allotmentDate) : null,
          listingDate: body.listingDate ? new Date(body.listingDate) : null,
        },
      });

      res.status(201).json({ success: true, data: ipo });
    } catch (error: any) {
      console.error('[IpoController.createIpo]', error);
      res.status(500).json({ success: false, message: 'Failed to create IPO record' });
    }
  }

  public static async updateIpo(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const body = req.body;

      const ipo = await prisma.ipoRecord.update({
        where: { id },
        data: {
          ...body,
          ...(body.openDate !== undefined && {
            openDate: body.openDate ? new Date(body.openDate) : null,
          }),
          ...(body.closeDate !== undefined && {
            closeDate: body.closeDate ? new Date(body.closeDate) : null,
          }),
          ...(body.allotmentDate !== undefined && {
            allotmentDate: body.allotmentDate ? new Date(body.allotmentDate) : null,
          }),
          ...(body.listingDate !== undefined && {
            listingDate: body.listingDate ? new Date(body.listingDate) : null,
          }),
        },
      });

      res.status(200).json({ success: true, data: ipo });
    } catch (error: any) {
      console.error('[IpoController.updateIpo]', error);
      res.status(500).json({ success: false, message: 'Failed to update IPO record' });
    }
  }

  public static async deleteIpo(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.ipoRecord.delete({ where: { id } });
      res.status(200).json({ success: true, message: 'IPO record deleted successfully' });
    } catch (error: any) {
      console.error('[IpoController.deleteIpo]', error);
      res.status(500).json({ success: false, message: 'Failed to delete IPO record' });
    }
  }
}

