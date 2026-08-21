import { FastifyInstance } from "fastify";
import {
  generateApiKey,
  listApiKeys,
  toggleApiKey,
  clearAllApiKeys,
  deleteApiKey,
} from "../services/apikey.service";

export async function registerApiKeyRoutes(app: FastifyInstance) {
  app.post("/api/v1/apikeys/generate", async (request, reply) => {
    try {
      const body = request.body as { name?: string };
      const name = body?.name || "Default Key";

      const { rawKey } = await generateApiKey(name);
      return reply.send({ rawKey });
    } catch (err: any) {
      return reply
        .code(500)
        .send({ error: err.message || "Failed to generate API key" });
    }
  });

  app.get("/api/v1/apikeys", async (_request, reply) => {
    try {
      const keys = await listApiKeys();
      return reply.send(keys);
    } catch (err: any) {
      return reply
        .code(500)
        .send({ error: err.message || "Failed to list API keys" });
    }
  });

  app.patch("/api/v1/apikeys/:id/toggle", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      await toggleApiKey(id);
      return reply.send({ success: true });
    } catch (err: any) {
      return reply
        .code(404)
        .send({ error: err.message || "API Key not found" });
    }
  });

  // DELETE ALL: DELETE /api/v1/apikeys
  app.delete("/api/v1/apikeys", async (_request, reply) => {
    try {
      await clearAllApiKeys();
      return reply.send({ success: true, message: "All API keys cleared" });
    } catch (err: any) {
      return reply
        .code(500)
        .send({ error: err.message || "Failed to clear API keys" });
    }
  });

  // DELETE SINGLE: DELETE /api/v1/apikeys/:id
  app.delete("/api/v1/apikeys/:id", async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      await deleteApiKey(id);
      return reply.send({ success: true });
    } catch (err: any) {
      return reply
        .code(404)
        .send({ error: err.message || "API Key not found" });
    }
  });
}
