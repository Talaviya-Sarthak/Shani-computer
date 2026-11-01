import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class SettingsController {
  // GET /api/settings — public, returns all settings as key:parsedValue map
  public static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const rows = await prisma.websiteSetting.findMany();
      const map: Record<string, any> = {};
      for (const row of rows) {
        try { map[row.key] = JSON.parse(row.valueJson); } catch { map[row.key] = row.valueJson; }
      }
      res.json({ success: true, data: map });
    } catch (e) {
      res.status(500).json({ success: false, message: 'Failed to fetch settings' });
    }
  }

  // GET /api/settings/:key — public
  public static async getByKey(req: Request, res: Response): Promise<void> {
    try {
      const row = await prisma.websiteSetting.findUnique({ where: { key: req.params.key } });
      if (!row) { res.status(404).json({ success: false, message: 'Setting not found' }); return; }
      res.json({ success: true, data: JSON.parse(row.valueJson) });
    } catch (e) {
      res.status(500).json({ success: false, message: 'Failed to fetch setting' });
    }
  }

  // PUT /api/settings/:key — admin only, upserts a setting
  public static async upsert(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { key } = req.params;
      const { value, description } = req.body;
      const row = await prisma.websiteSetting.upsert({
        where: { key },
        update: { valueJson: JSON.stringify(value), ...(description && { description }) },
        create: { key, valueJson: JSON.stringify(value), description },
      });
      res.json({ success: true, data: row });
    } catch (e) {
      res.status(500).json({ success: false, message: 'Failed to save setting' });
    }
  }
}
