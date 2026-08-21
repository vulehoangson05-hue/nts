import { FastifyInstance } from "fastify";
import { apiKeyMiddleware } from "../security/apiKey.middleware";
import { createNotificationJobs } from "../services/notification.service";

export async function registerNotificationRoutes(app: FastifyInstance) {
  app.post(
    "/api/v1/notifications",
    { preHandler: apiKeyMiddleware },
    async (request, reply) => {
      try {
        const body = request.body as {
          header?: string;
          content: string;
          channels: string[];
          scheduledAt?: string;
        };

        const result = await createNotificationJobs(body);
        return reply.code(200).send(result);
      } catch (err: any) {
        return reply
          .code(400)
          .send({ error: err.message || "Invalid request" });
      }
    },
  );
}
