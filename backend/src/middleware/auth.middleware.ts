import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, JwtPayload } from '../utils/jwt';
import { prisma } from '../utils/prisma';

export interface AuthenticatedRequest extends Request {
  admin?: JwtPayload;
}

export async function authenticateJWT(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // 1. Look in HttpOnly cookies first
    let token = req.cookies?.accessToken;

    // 2. Fallback to Authorization: Bearer <token>
    if (!token && req.headers.authorization) {
      const parts = req.headers.authorization.split(' ');
      if (parts.length === 2 && parts[0] === 'Bearer') {
        token = parts[1];
      }
    }

    if (!token) {
      res.status(401).json({
        success: false,
        message: 'Authentication required. No token provided.',
      });
      return;
    }

    const payload = verifyAccessToken(token);
    if (!payload) {
      res.status(401).json({
        success: false,
        message: 'Invalid or expired access token.',
      });
      return;
    }

    // Verify admin is active
    const admin = await prisma.admin.findUnique({
      where: { id: payload.userId },
      select: { id: true, email: true, role: true, isActive: true },
    });

    if (!admin || !admin.isActive) {
      res.status(403).json({
        success: false,
        message: 'Account is deactivated or does not exist.',
      });
      return;
    }

    req.admin = {
      userId: admin.id,
      email: admin.email,
      role: admin.role,
    };

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal authentication error.',
    });
  }
}

export function authorizeRole(...roles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.admin) {
      res.status(401).json({
        success: false,
        message: 'Authentication required.',
      });
      return;
    }

    if (roles.length > 0 && !roles.includes(req.admin.role)) {
      res.status(403).json({
        success: false,
        message: 'Forbidden: Insufficient privileges for this action.',
      });
      return;
    }

    next();
  };
}

