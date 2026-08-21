import { FastifyInstance } from 'fastify';
import { prisma } from '../db/prisma';

export async function registerRecipientRoutes(app: FastifyInstance) {
  app.get('/api/v1/recipients', async (_request, reply) => {
    try {
      const recipients = await prisma.testRecipient.findMany({
        orderBy: { createdAt: 'desc' },
      });
      return reply.send(recipients);
    } catch (err: any) {
      return reply.code(500).send({ error: err.message || 'Failed to list recipients' });
    }
  });

  app.post('/api/v1/recipients', async (request, reply) => {
    try {
      const body = request.body as {
        name: string;
        email?: string;
        telegramChatId?: string;
        discordId?: string;
      };

      if (!body.name) {
        return reply.code(400).send({ error: 'name is required' });
      }

      const recipient = await prisma.testRecipient.create({
        data: {
          name: body.name,
          email: body.email,
          telegramChatId: body.telegramChatId,
          discordId: body.discordId,
        },
      });

      return reply.code(201).send(recipient);
    } catch (err: any) {
      return reply.code(500).send({ error: err.message || 'Failed to create recipient' });
    }
  });

  app.delete('/api/v1/recipients/:id', async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      await prisma.testRecipient.delete({ where: { id } });
      return reply.send({ success: true });
    } catch (err: any) {
      return reply.code(404).send({ error: err.message || 'Recipient not found' });
    }
  });
}
