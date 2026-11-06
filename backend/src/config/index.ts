import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  databaseUrl: process.env.DATABASE_URL || '',
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'shani_default_access_secret_change_in_production',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'shani_default_refresh_secret_change_in_production',
    accessExpiry: '15m',
    refreshExpiry: '7d',
    refreshExpiryMs: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  },
  cors: {
    origin: process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.includes(',')
        ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
        : process.env.CORS_ORIGIN
      : ['http://localhost:5173', 'https://shani-computer.vercel.app'],
    credentials: true,
  },
  storage: {
    driver: (process.env.STORAGE_DRIVER || 'local') as 'local' | 'supabase',
    uploadDir: process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads'),
    supabaseUrl: process.env.SUPABASE_URL || '',
    supabaseKey: process.env.SUPABASE_KEY || '',
    bucket: process.env.SUPABASE_STORAGE_BUCKET || 'shani-computer',
    maxFileSizeMb: 15,
  },
};

