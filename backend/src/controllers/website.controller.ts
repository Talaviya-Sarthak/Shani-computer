import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { config } from '../config';

// Helper to get current India time
function getIndiaNow(): Date {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
}

function getDayOfWeek(date: Date): number {
  return date.getDay(); // 0=Sunday, 1=Monday, etc.
}

function formatTime(date: Date): string {
  return date.toTimeString().slice(0, 5);
}

function parseTime(timeStr: string): { hours: number; minutes: number } {
  const [h, m] = timeStr.split(':').map(Number);
  return { hours: h, minutes: m };
}

function isTimeInRange(current: Date, start: string, end: string): boolean {
  const { hours: sh, minutes: sm } = parseTime(start);
  const { hours: eh, minutes: em } = parseTime(end);
  const ch = current.getHours();
  const cm = current.getMinutes();
  const currentMins = ch * 60 + cm;
  const startMins = sh * 60 + sm;
  const endMins = eh * 60 + em;
  return currentMins >= startMins && currentMins < endMins;
}

function isInBreak(current: Date, breakStart: string, breakEnd: string): boolean {
  if (!breakStart || !breakEnd) return false;
  return isTimeInRange(current, breakStart, breakEnd);
}

// ============================================
// SHOP STATUS
// ============================================
export class WebsiteController {
  // Get current shop status (public)
  public static async getShopStatus(_req: Request, res: Response): Promise<void> {
    try {
      const now = getIndiaNow();
      const dayOfWeek = getDayOfWeek(now);
      const currentTime = formatTime(now);

      // Get config
      const config = await prisma.shopStatusConfig.findFirst();
      const workingHours = await prisma.workingHours.findMany();
      const holidays = await prisma.holiday.findMany();

      let status = 'OPEN';
      let messageEn = 'Open Now';
      let messageGu = 'હાલમાં open';
      let nextOpenEn = '';
      let nextOpenGu = '';

      // Check manual override first
      if (config?.isManualOverride && config.manualStatus) {
        status = config.manualStatus;
        if (status === 'CLOSED') {
          messageEn = 'Temporarily Closed';
          messageGu = 'અસ્થાયીરૂપથી closed';
        } else if (status === 'TEMPORARILY_CLOSED') {
          messageEn = 'Temporarily Closed';
          messageGu = 'અસ્થાયીરૂપથી closed';
        } else if (status === 'HOLIDAY') {
          messageEn = 'Holiday';
          messageGu = 'Holiday';
        }
        res.json({
          success: true,
          data: {
            status,
            messageEn,
            messageGu,
            announcementEn: config.announcementEn,
            announcementGu: config.announcementGu,
            isManualOverride: true,
          },
        });
        return;
      }

      // Check holidays
      const todayHolidays = holidays.filter((h) => {
        const holidayDate = new Date(h.date);
        return holidayDate.toDateString() === now.toDateString();
      });
      if (todayHolidays.length > 0) {
        status = 'HOLIDAY';
        messageEn = `Holiday - ${todayHolidays[0].nameEn}`;
        messageGu = `Holiday - ${todayHolidays[0].nameGu}`;
        res.json({
          success: true,
          data: {
            status,
            messageEn,
            messageGu,
            holidayNameEn: todayHolidays[0].nameEn,
            holidayNameGu: todayHolidays[0].nameGu,
            announcementEn: config?.announcementEn,
            announcementGu: config?.announcementGu,
            isManualOverride: false,
          },
        });
        return;
      }

      // Check working hours
      const todayHours = workingHours.find((w) => w.dayOfWeek === dayOfWeek);
      if (!todayHours?.isOpen) {
        status = 'CLOSED';
        // Find next open day
        for (let i = 1; i <= 7; i++) {
          const nextDay = (dayOfWeek + i) % 7;
          const nextDayHours = workingHours.find((w) => w.dayOfWeek === nextDay);
          if (nextDayHours?.isOpen && nextDayHours.openTime) {
            const dayNamesEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const dayNamesGu = ['રવિવાર', 'સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરુવાર', 'શુક્રવાર', 'શનિવાર'];
            nextOpenEn = `Opens ${dayNamesEn[nextDay]} at ${nextDayHours.openTime}`;
            nextOpenGu = `${dayNamesGu[nextDay]} ${nextDayHours.openTime} વાગ્યે open`;
            break;
          }
        }
        res.json({
          success: true,
          data: {
            status,
            messageEn: 'Closed Now',
            messageGu: 'હાલમાં closed',
            nextOpenEn,
            nextOpenGu,
            announcementEn: config?.announcementEn,
            announcementGu: config?.announcementGu,
            isManualOverride: false,
          },
        });
        return;
      }

      // Check if within time range
      if (todayHours.openTime && todayHours.closeTime) {
        const inBreak = isInBreak(now, todayHours.breakStart || '', todayHours.breakEnd || '');
        const inHours = isTimeInRange(now, todayHours.openTime, todayHours.closeTime);

        if (inBreak) {
          status = 'CLOSED';
          messageEn = 'On Break';
          messageGu = 'Break time';
          if (todayHours.breakEnd) {
            nextOpenEn = `Opens at ${todayHours.breakEnd}`;
            nextOpenGu = `${todayHours.breakEnd} વાગ્યे open`;
          }
        } else if (!inHours) {
          status = 'CLOSED';
          messageEn = 'Closed Now';
          messageGu = 'હાલમાં closed';
          nextOpenEn = `Opens at ${todayHours.openTime}`;
          nextOpenGu = `${todayHours.openTime} વાગ્યे open`;
        }
      }

      res.json({
        success: true,
        data: {
          status,
          messageEn,
          messageGu,
          nextOpenEn,
          nextOpenGu,
          todayHours: {
            openTime: todayHours.openTime,
            closeTime: todayHours.closeTime,
            breakStart: todayHours.breakStart,
            breakEnd: todayHours.breakEnd,
          },
          announcementEn: config?.announcementEn,
          announcementGu: config?.announcementGu,
          isManualOverride: false,
        },
      });
    } catch (error) {
      console.error('[WebsiteController.getShopStatus]', error);
      res.status(500).json({ success: false, message: 'Failed to get shop status' });
    }
  }

  // Update shop status config (admin)
  public static async updateShopStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { manualStatus, isManualOverride, announcementEn, announcementGu } = req.body;

      let config = await prisma.shopStatusConfig.findFirst();
      if (!config) {
        config = await prisma.shopStatusConfig.create({
          data: { manualStatus: 'OPEN', isManualOverride: false },
        });
      }

      const updated = await prisma.shopStatusConfig.update({
        where: { id: config.id },
        data: {
          manualStatus: manualStatus || config.manualStatus,
          isManualOverride: isManualOverride ?? config.isManualOverride,
          announcementEn,
          announcementGu,
        },
      });

      res.json({ success: true, data: updated });
    } catch (error) {
      console.error('[WebsiteController.updateShopStatus]', error);
      res.status(500).json({ success: false, message: 'Failed to update shop status' });
    }
  }

  // Get/Set working hours
  public static async getWorkingHours(_req: Request, res: Response): Promise<void> {
    try {
      const hours = await prisma.workingHours.findMany({ orderBy: { dayOfWeek: 'asc' } });
      res.json({ success: true, data: hours });
    } catch (error) {
      console.error('[WebsiteController.getWorkingHours]', error);
      res.status(500).json({ success: false, message: 'Failed to get working hours' });
    }
  }

  public static async updateWorkingHours(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { dayOfWeek, isOpen, openTime, closeTime, breakStart, breakEnd } = req.body;

      const hours = await prisma.workingHours.upsert({
        where: { dayOfWeek },
        create: { dayOfWeek, isOpen, openTime, closeTime, breakStart, breakEnd },
        update: { isOpen, openTime, closeTime, breakStart, breakEnd },
      });

      res.json({ success: true, data: hours });
    } catch (error) {
      console.error('[WebsiteController.updateWorkingHours]', error);
      res.status(500).json({ success: false, message: 'Failed to update working hours' });
    }
  }

  // Holidays CRUD
  public static async getHolidays(_req: Request, res: Response): Promise<void> {
    try {
      const holidays = await prisma.holiday.findMany({ orderBy: { date: 'asc' } });
      res.json({ success: true, data: holidays });
    } catch (error) {
      console.error('[WebsiteController.getHolidays]', error);
      res.status(500).json({ success: false, message: 'Failed to get holidays' });
    }
  }

  public static async createHoliday(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { date, nameEn, nameGu, isRecurring } = req.body;
      const holiday = await prisma.holiday.create({
        data: { date: new Date(date), nameEn, nameGu, isRecurring },
      });
      res.json({ success: true, data: holiday });
    } catch (error) {
      console.error('[WebsiteController.createHoliday]', error);
      res.status(500).json({ success: false, message: 'Failed to create holiday' });
    }
  }

  public static async deleteHoliday(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.holiday.delete({ where: { id } });
      res.json({ success: true, message: 'Holiday deleted' });
    } catch (error) {
      console.error('[WebsiteController.deleteHoliday]', error);
      res.status(500).json({ success: false, message: 'Failed to delete holiday' });
    }
  }

  // ============================================
  // GOOGLE REVIEWS CONFIG
  // ============================================
  public static async getGoogleReviewConfig(_req: Request, res: Response): Promise<void> {
    try {
      let config = await prisma.googleReviewConfig.findFirst();
      if (!config) {
        config = await prisma.googleReviewConfig.create({ data: {} });
      }
      res.json({ success: true, data: config });
    } catch (error) {
      console.error('[WebsiteController.getGoogleReviewConfig]', error);
      res.status(500).json({ success: false, message: 'Failed to get config' });
    }
  }

  public static async updateGoogleReviewConfig(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      let config = await prisma.googleReviewConfig.findFirst();
      if (!config) {
        config = await prisma.googleReviewConfig.create({ data: {} });
      }
      const updated = await prisma.googleReviewConfig.update({
        where: { id: config.id },
        data: req.body,
      });
      res.json({ success: true, data: updated });
    } catch (error) {
      console.error('[WebsiteController.updateGoogleReviewConfig]', error);
      res.status(500).json({ success: false, message: 'Failed to update config' });
    }
  }

  // ============================================
  // SOCIAL PAGES
  // ============================================
  public static async getSocialPages(_req: Request, res: Response): Promise<void> {
    try {
      const pages = await prisma.socialPage.findMany({
        where: { isEnabled: true },
        orderBy: { sortOrder: 'asc' },
      });
      res.json({ success: true, data: pages });
    } catch (error) {
      console.error('[WebsiteController.getSocialPages]', error);
      res.status(500).json({ success: false, message: 'Failed to get social pages' });
    }
  }

  public static async getAllSocialPages(_req: Request, res: Response): Promise<void> {
    try {
      const pages = await prisma.socialPage.findMany({ orderBy: { sortOrder: 'asc' } });
      res.json({ success: true, data: pages });
    } catch (error) {
      console.error('[WebsiteController.getAllSocialPages]', error);
      res.status(500).json({ success: false, message: 'Failed to get social pages' });
    }
  }

  public static async createSocialPage(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const page = await prisma.socialPage.create({ data: req.body });
      res.json({ success: true, data: page });
    } catch (error) {
      console.error('[WebsiteController.createSocialPage]', error);
      res.status(500).json({ success: false, message: 'Failed to create social page' });
    }
  }

  public static async updateSocialPage(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const page = await prisma.socialPage.update({ where: { id }, data: req.body });
      res.json({ success: true, data: page });
    } catch (error) {
      console.error('[WebsiteController.updateSocialPage]', error);
      res.status(500).json({ success: false, message: 'Failed to update social page' });
    }
  }

  public static async deleteSocialPage(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.socialPage.delete({ where: { id } });
      res.json({ success: true, message: 'Social page deleted' });
    } catch (error) {
      console.error('[WebsiteController.deleteSocialPage]', error);
      res.status(500).json({ success: false, message: 'Failed to delete social page' });
    }
  }

  // ============================================
  // TEAM MEMBERS
  // ============================================
  public static async getTeamMembers(_req: Request, res: Response): Promise<void> {
    try {
      const members = await prisma.teamMember.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: 'asc' },
      });
      res.json({ success: true, data: members });
    } catch (error) {
      console.error('[WebsiteController.getTeamMembers]', error);
      res.status(500).json({ success: false, message: 'Failed to get team members' });
    }
  }

  public static async getAllTeamMembers(_req: Request, res: Response): Promise<void> {
    try {
      const members = await prisma.teamMember.findMany({ orderBy: { sortOrder: 'asc' } });
      res.json({ success: true, data: members });
    } catch (error) {
      console.error('[WebsiteController.getAllTeamMembers]', error);
      res.status(500).json({ success: false, message: 'Failed to get team members' });
    }
  }

  public static async createTeamMember(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const member = await prisma.teamMember.create({ data: req.body });
      res.json({ success: true, data: member });
    } catch (error) {
      console.error('[WebsiteController.createTeamMember]', error);
      res.status(500).json({ success: false, message: 'Failed to create team member' });
    }
  }

  public static async updateTeamMember(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const member = await prisma.teamMember.update({ where: { id }, data: req.body });
      res.json({ success: true, data: member });
    } catch (error) {
      console.error('[WebsiteController.updateTeamMember]', error);
      res.status(500).json({ success: false, message: 'Failed to update team member' });
    }
  }

  public static async deleteTeamMember(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.teamMember.delete({ where: { id } });
      res.json({ success: true, message: 'Team member deleted' });
    } catch (error) {
      console.error('[WebsiteController.deleteTeamMember]', error);
      res.status(500).json({ success: false, message: 'Failed to delete team member' });
    }
  }

  // ============================================
  // SCHOLARSHIPS
  // ============================================
  public static async getScholarships(req: Request, res: Response): Promise<void> {
    try {
      const { isFeatured, page = '1', limit = '10' } = req.query;
      const pageNum = parseInt(String(page), 10) || 1;
      const take = parseInt(String(limit), 10) || 10;
      const skip = (pageNum - 1) * take;

      const where: any = { isActive: true, status: 'PUBLISHED' };
      if (isFeatured === 'true') where.isFeatured = true;

      const [total, scholarships] = await Promise.all([
        prisma.scholarship.count({ where }),
        prisma.scholarship.findMany({
          where,
          orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
          skip,
          take,
        }),
      ]);

      res.json({
        success: true,
        data: {
          items: scholarships,
          pagination: { total, page: pageNum, limit: take, totalPages: Math.ceil(total / take) },
        },
      });
    } catch (error) {
      console.error('[WebsiteController.getScholarships]', error);
      res.status(500).json({ success: false, message: 'Failed to get scholarships' });
    }
  }

  public static async getAllScholarships(_req: Request, res: Response): Promise<void> {
    try {
      const scholarships = await prisma.scholarship.findMany({ orderBy: { createdAt: 'desc' } });
      res.json({ success: true, data: scholarships });
    } catch (error) {
      console.error('[WebsiteController.getAllScholarships]', error);
      res.status(500).json({ success: false, message: 'Failed to get scholarships' });
    }
  }

  public static async createScholarship(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { deadlineDate, ...data } = req.body;
      const scholarship = await prisma.scholarship.create({
        data: {
          ...data,
          deadlineDate: deadlineDate ? new Date(deadlineDate) : null,
          publicationDate: req.body.publicationDate ? new Date(req.body.publicationDate) : new Date(),
        },
      });
      res.json({ success: true, data: scholarship });
    } catch (error) {
      console.error('[WebsiteController.createScholarship]', error);
      res.status(500).json({ success: false, message: 'Failed to create scholarship' });
    }
  }

  public static async updateScholarship(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { deadlineDate, ...data } = req.body;
      const scholarship = await prisma.scholarship.update({
        where: { id },
        data: {
          ...data,
          ...(deadlineDate !== undefined && {
            deadlineDate: deadlineDate ? new Date(deadlineDate) : null,
          }),
          ...(req.body.publicationDate !== undefined && {
            publicationDate: req.body.publicationDate ? new Date(req.body.publicationDate) : new Date(),
          }),
        },
      });
      res.json({ success: true, data: scholarship });
    } catch (error) {
      console.error('[WebsiteController.updateScholarship]', error);
      res.status(500).json({ success: false, message: 'Failed to update scholarship' });
    }
  }

  public static async deleteScholarship(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.scholarship.delete({ where: { id } });
      res.json({ success: true, message: 'Scholarship deleted' });
    } catch (error) {
      console.error('[WebsiteController.deleteScholarship]', error);
      res.status(500).json({ success: false, message: 'Failed to delete scholarship' });
    }
  }

  // ============================================
  // HOME SLIDES
  // ============================================
  public static async getHomeSlides(_req: Request, res: Response): Promise<void> {
    try {
      const now = new Date();
      const slides = await prisma.homeSlide.findMany({
        where: {
          isActive: true,
          OR: [
            { startDate: null, endDate: null },
            { startDate: { lte: now }, endDate: null },
            { startDate: null, endDate: { gte: now } },
            { startDate: { lte: now }, endDate: { gte: now } },
          ],
        },
        orderBy: { sortOrder: 'asc' },
      });
      res.json({ success: true, data: slides });
    } catch (error) {
      console.error('[WebsiteController.getHomeSlides]', error);
      res.status(500).json({ success: false, message: 'Failed to get slides' });
    }
  }

  public static async getAllHomeSlides(_req: Request, res: Response): Promise<void> {
    try {
      const slides = await prisma.homeSlide.findMany({ orderBy: { sortOrder: 'asc' } });
      res.json({ success: true, data: slides });
    } catch (error) {
      console.error('[WebsiteController.getAllHomeSlides]', error);
      res.status(500).json({ success: false, message: 'Failed to get slides' });
    }
  }

  public static async createHomeSlide(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { startDate, endDate, ...data } = req.body;
      const lastSlide = await prisma.homeSlide.findFirst({
        orderBy: { sortOrder: 'desc' },
        select: { sortOrder: true },
      });
      const slide = await prisma.homeSlide.create({
        data: {
          ...data,
          sortOrder: data.sortOrder ?? (lastSlide?.sortOrder ?? -1) + 1,
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
        },
      });
      res.json({ success: true, data: slide });
    } catch (error) {
      console.error('[WebsiteController.createHomeSlide]', error);
      res.status(500).json({ success: false, message: 'Failed to create slide' });
    }
  }

  public static async updateHomeSlide(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { startDate, endDate, ...data } = req.body;
      const slide = await prisma.homeSlide.update({
        where: { id },
        data: {
          ...data,
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
        },
      });
      res.json({ success: true, data: slide });
    } catch (error) {
      console.error('[WebsiteController.updateHomeSlide]', error);
      res.status(500).json({ success: false, message: 'Failed to update slide' });
    }
  }

  public static async deleteHomeSlide(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await prisma.homeSlide.delete({ where: { id } });
      res.json({ success: true, message: 'Slide deleted' });
    } catch (error) {
      console.error('[WebsiteController.deleteHomeSlide]', error);
      res.status(500).json({ success: false, message: 'Failed to delete slide' });
    }
  }
}