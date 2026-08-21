import { FastifyInstance } from 'fastify';
import path from 'path';

export async function registerDashboardRoutes(app: FastifyInstance) {
  app.get('/dashboard', async (_request, reply) => {
    return reply.sendFile('index.html');
  });
}
