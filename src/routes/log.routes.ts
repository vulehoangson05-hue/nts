import { FastifyInstance } from 'fastify';
import { queryLogs } from '../services/log.service';

export async function registerLogRoutes(app: FastifyInstance) {
  app.get('/api/v1/logs', async (request, reply) => {
    try {
      const query = request.query as {
        traceId?: string;
        status?: string;
        channel?: string;
        page?: string;
        limit?: string;
      };

      const result = await queryLogs({
        traceId: query.traceId,
        status: query.status,
        channel: query.channel,
        page: query.page ? parseInt(query.page, 10) : 1,
        limit: query.limit ? parseInt(query.limit, 10) : 20,
      });

      return reply.send(result);
    } catch (err: any) {
      return reply.code(500).send({ error: err.message || 'Failed to query logs' });
    }
  });
}
