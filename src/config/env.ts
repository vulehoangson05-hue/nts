import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const env = {
  PORT: parseInt(process.env.PORT || '3000', 10),
  DATABASE_URL: process.env.DATABASE_URL || '',
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  DASHBOARD_USER: process.env.DASHBOARD_USER || '',
  DASHBOARD_PASS: process.env.DASHBOARD_PASS || '',
};

// Validate required env vars
if (!env.DASHBOARD_USER || !env.DASHBOARD_PASS) {
  throw new Error('DASHBOARD_USER and DASHBOARD_PASS must be set in .env file');
}

if (!env.DATABASE_URL) {
  throw new Error('DATABASE_URL must be set in .env file');
}
