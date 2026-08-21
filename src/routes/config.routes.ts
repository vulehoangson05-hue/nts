import { FastifyInstance } from 'fastify';
import { prisma } from '../db/prisma';
import {
  getSystemConfigFromCache,
  setSystemConfigToCache,
  SystemConfig,
} from '../cache/systemConfig.cache';

export async function registerConfigRoutes(app: FastifyInstance) {
  app.get('/api/v1/config', async (_request, reply) => {
    const config = await getSystemConfigFromCache();
    return reply.send(config || {});
  });

  app.post('/api/v1/config', async (request, reply) => {
    try {
      const body = request.body as {
        smtpHost?: string;
        smtpUser?: string;
        smtpPass?: string;
        telegramBotToken?: string;
        discordBotToken?: string;
      };

      const config = await prisma.systemConfig.upsert({
        where: { id: 1 },
        update: {
          smtpHost: body.smtpHost ?? undefined,
          smtpUser: body.smtpUser ?? undefined,
          smtpPass: body.smtpPass ?? undefined,
          telegramBotToken: body.telegramBotToken ?? undefined,
          discordBotToken: body.discordBotToken ?? undefined,
        },
        create: {
          id: 1,
          smtpHost: body.smtpHost,
          smtpUser: body.smtpUser,
          smtpPass: body.smtpPass,
          telegramBotToken: body.telegramBotToken,
          discordBotToken: body.discordBotToken,
        },
      });

      // Write to Redis cache
      await setSystemConfigToCache(config as SystemConfig);

      return reply.send({ success: true });
    } catch (err: any) {
      return reply.code(500).send({ error: err.message || 'Failed to update config' });
    }
  });
}
