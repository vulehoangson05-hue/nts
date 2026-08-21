import { FastifyInstance } from "fastify";
import fastifyBasicAuth from "@fastify/basic-auth";
import { env } from "../config/env";

export async function registerDashboardAuth(app: FastifyInstance) {
  await app.register(fastifyBasicAuth, {
    validate: (
      username: string,
      password: string,
      _req: any,
      reply: any,
      done: any,
    ) => {
      if (username === env.DASHBOARD_USER && password === env.DASHBOARD_PASS) {
        done();
      } else {
        done(new Error("Unauthorized"));
      }
    },
    authenticate: true,
  });

  // Apply auth to dashboard and admin routes
  app.addHook("preHandler", async (request, reply) => {
    const url = request.url;

    const isDashboardRoute = url.startsWith("/dashboard");
    const isAdminApiRoute =
      url.startsWith("/api/v1/apikeys") ||
      url.startsWith("/api/v1/recipients") ||
      url.startsWith("/api/v1/logs") ||
      (url.startsWith("/api/v1/config") && request.method === "GET") ||
      (url.startsWith("/api/v1/config") && request.method === "POST");

    if (isDashboardRoute || isAdminApiRoute) {
      try {
        // Bọc basicAuth bằng Promise và thêm tham số callback (err)
        await new Promise<void>((resolve, reject) => {
          app.basicAuth(request, reply, (err: any) => {
            if (err) return reject(err);
            resolve();
          });
        });
      } catch (err) {
        reply.code(401).send({ error: "Unauthorized" });
      }
    }
  });
}
