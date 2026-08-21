import { redisClient } from '../config/redis';
import { prisma } from '../db/prisma';

const CONFIG_CACHE_KEY = 'system:config';

export interface SystemConfig {
  id: number;
  smtpHost: string | null;
  smtpUser: string | null;
  smtpPass: string | null;
  telegramBotToken: string | null;
  discordBotToken: string | null;
}

export async function getSystemConfigFromCache(): Promise<SystemConfig | null> {
  try {
    const cached = await redisClient.get(CONFIG_CACHE_KEY);
    if (cached) {
      return JSON.parse(cached) as SystemConfig;
    }

    // Fallback to DB
    const config = await prisma.systemConfig.findUnique({
      where: { id: 1 },
    });

    if (config) {
      await setSystemConfigToCache(config as SystemConfig);
      return config as SystemConfig;
    }

    return null;
  } catch (err) {
    console.error('Error getting system config from cache:', err);
    return null;
  }
}

export async function setSystemConfigToCache(config: SystemConfig): Promise<void> {
  await redisClient.set(CONFIG_CACHE_KEY, JSON.stringify(config));
}

export async function invalidateSystemConfigCache(): Promise<void> {
  await redisClient.del(CONFIG_CACHE_KEY);
}
