import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { comparePassword, hashPassword, hashToken } from '../utils/hash';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { config } from '../config';

export class AuthController {
  /**
   * Admin Login
   */
  public static async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      const admin = await prisma.admin.findUnique({
        where: { email: email.toLowerCase() },
      });

      if (!admin || !admin.isActive) {
        res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
        return;
      }

      const isValid = await comparePassword(password, admin.passwordHash);
      if (!isValid) {
        res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
        return;
      }

      const payload = {
        userId: admin.id,
        email: admin.email,
        role: admin.role,
      };

      const accessToken = signAccessToken(payload);
      const refreshToken = signRefreshToken(payload);

      // Store hashed refresh token in DB
      const tokenHash = hashToken(refreshToken);
      const expiresAt = new Date(Date.now() + config.jwt.refreshExpiryMs);

      await prisma.adminRefreshToken.create({
        data: {
          adminId: admin.id,
          tokenHash,
          expiresAt,
        },
      });

      // Update last login
      await prisma.admin.update({
        where: { id: admin.id },
        data: { lastLoginAt: new Date() },
      });

      // Record activity log
      await prisma.adminActivityLog.create({
        data: {
          adminId: admin.id,
          action: 'LOGIN',
          entityType: 'Admin',
          entityId: admin.id,
          details: 'Admin logged in successfully',
          ipAddress: req.ip,
        },
      });

      // Set HttpOnly cookies
      const isProd = config.isProduction;
      res.cookie('accessToken', accessToken, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
        maxAge: 15 * 60 * 1000, // 15 mins
      });

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
        maxAge: config.jwt.refreshExpiryMs, // 7 days
      });

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          admin: {
            id: admin.id,
            email: admin.email,
            fullName: admin.fullName,
            role: admin.role,
          },
          accessToken,
        },
      });
    } catch (error: any) {
      console.error('[AuthController.login]', error);
      res.status(500).json({ success: false, message: 'Server error during login' });
    }
  }

  /**
   * Refresh Token with Rotation
   */
  public static async refresh(req: Request, res: Response): Promise<void> {
    try {
      const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

      if (!refreshToken) {
        res.status(401).json({ success: false, message: 'Refresh token not found' });
        return;
      }

      const decoded = verifyRefreshToken(refreshToken);
      if (!decoded) {
        res.status(401).json({ success: false, message: 'Invalid or expired refresh token' });
        return;
      }

      const tokenHash = hashToken(refreshToken);

      // Verify token exists and is not revoked
      const storedToken = await prisma.adminRefreshToken.findUnique({
        where: { tokenHash },
        include: { admin: true },
      });

      if (!storedToken || storedToken.revoked || storedToken.expiresAt < new Date()) {
        res.status(401).json({ success: false, message: 'Refresh token has been revoked or expired' });
        return;
      }

      if (!storedToken.admin.isActive) {
        res.status(403).json({ success: false, message: 'Account is inactive' });
        return;
      }

      // Rotate: Revoke the old token
      await prisma.adminRefreshToken.update({
        where: { id: storedToken.id },
        data: { revoked: true },
      });

      // Issue new pair
      const payload = {
        userId: storedToken.admin.id,
        email: storedToken.admin.email,
        role: storedToken.admin.role,
      };

      const newAccessToken = signAccessToken(payload);
      const newRefreshToken = signRefreshToken(payload);
      const newTokenHash = hashToken(newRefreshToken);
      const newExpiresAt = new Date(Date.now() + config.jwt.refreshExpiryMs);

      await prisma.adminRefreshToken.create({
        data: {
          adminId: storedToken.admin.id,
          tokenHash: newTokenHash,
          expiresAt: newExpiresAt,
        },
      });

      const isProd = config.isProduction;
      res.cookie('accessToken', newAccessToken, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
        maxAge: 15 * 60 * 1000,
      });

      res.cookie('refreshToken', newRefreshToken, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
        maxAge: config.jwt.refreshExpiryMs,
      });

      res.status(200).json({
        success: true,
        message: 'Tokens refreshed successfully',
        data: {
          accessToken: newAccessToken,
        },
      });
    } catch (error: any) {
      console.error('[AuthController.refresh]', error);
      res.status(500).json({ success: false, message: 'Server error during token refresh' });
    }
  }

  /**
   * Logout
   */
  public static async logout(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const refreshToken = req.cookies?.refreshToken;
      if (refreshToken) {
        const tokenHash = hashToken(refreshToken);
        await prisma.adminRefreshToken.updateMany({
          where: { tokenHash },
          data: { revoked: true },
        });
      }

      if (req.admin?.userId) {
        await prisma.adminActivityLog.create({
          data: {
            adminId: req.admin.userId,
            action: 'LOGOUT',
            entityType: 'Admin',
            entityId: req.admin.userId,
            details: 'Admin logged out',
            ipAddress: req.ip,
          },
        });
      }

      res.clearCookie('accessToken');
      res.clearCookie('refreshToken');

      res.status(200).json({
        success: true,
        message: 'Logged out successfully',
      });
    } catch (error: any) {
      console.error('[AuthController.logout]', error);
      res.status(500).json({ success: false, message: 'Server error during logout' });
    }
  }

  /**
   * Get Current Admin Profile
   */
  public static async getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.admin) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const admin = await prisma.admin.findUnique({
        where: { id: req.admin.userId },
        select: {
          id: true,
          email: true,
          fullName: true,
          role: true,
          lastLoginAt: true,
          createdAt: true,
        },
      });

      if (!admin) {
        res.status(404).json({ success: false, message: 'Admin not found' });
        return;
      }

      res.status(200).json({
        success: true,
        data: admin,
      });
    } catch (error: any) {
      console.error('[AuthController.getProfile]', error);
      res.status(500).json({ success: false, message: 'Server error retrieving profile' });
    }
  }

  /**
   * Change Password
   */
  public static async changePassword(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.admin) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const { currentPassword, newPassword } = req.body;

      const admin = await prisma.admin.findUnique({
        where: { id: req.admin.userId },
      });

      if (!admin) {
        res.status(404).json({ success: false, message: 'Admin not found' });
        return;
      }

      const isValid = await comparePassword(currentPassword, admin.passwordHash);
      if (!isValid) {
        res.status(400).json({ success: false, message: 'Current password does not match' });
        return;
      }

      const newHash = await hashPassword(newPassword);

      await prisma.admin.update({
        where: { id: admin.id },
        data: { passwordHash: newHash },
      });

      // Revoke all existing refresh tokens
      await prisma.adminRefreshToken.updateMany({
        where: { adminId: admin.id, revoked: false },
        data: { revoked: true },
      });

      await prisma.adminActivityLog.create({
        data: {
          adminId: admin.id,
          action: 'PASSWORD_CHANGE',
          entityType: 'Admin',
          entityId: admin.id,
          details: 'Password was updated successfully',
          ipAddress: req.ip,
        },
      });

      res.status(200).json({
        success: true,
        message: 'Password changed successfully. Please log in again.',
      });
    } catch (error: any) {
      console.error('[AuthController.changePassword]', error);
      res.status(500).json({ success: false, message: 'Server error changing password' });
    }
  }
}

