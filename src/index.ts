import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import path from "path";
import { env } from "./config/env";
import { redisClient } from "./config/redis";
import { prisma } from "./db/prisma";
import { registerDashboardAuth } from "./security/dashboardAuth";
import { startWorkers } from "./queue/queue.worker";
import { notificationQueue } from "./queue/queue.producer";
import { registerNotificationRoutes } from "./routes/notification.routes";
import { registerConfigRoutes } from "./routes/config.routes";
import { registerApiKeyRoutes } from "./routes/apikey.routes";
import { registerRecipientRoutes } from "./routes/recipient.routes";
import { registerLogRoutes } from "./routes/log.routes";
import { registerDashboardRoutes } from "./routes/dashboard.routes";

async function main() {
  const app = Fastify({
    logger: true,
  });

  // Register static files for dashboard
  await app.register(fastifyStatic, {
    root: path.join(__dirname, "public"),
    prefix: "/",
  });

  // Register dashboard auth
  await registerDashboardAuth(app);

  // Register routes
  await registerNotificationRoutes(app);
  await registerConfigRoutes(app);
  await registerApiKeyRoutes(app);
  await registerRecipientRoutes(app);
  await registerLogRoutes(app);
  await registerDashboardRoutes(app);

  // Start workers
  startWorkers();

  // Start server
  try {
    await app.listen({ port: env.PORT, host: "0.0.0.0" });
    console.log(`🚀 Notification Service running on port ${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }

  // Graceful shutdown
  const shutdown = async (signal: string) => {
    console.log(`\n📥 Received ${signal}, shutting down gracefully...`);

    try {
      await notificationQueue.close();
      await redisClient.quit();
      await prisma.$disconnect();
      await app.close();
      console.log("👋 Graceful shutdown complete");
      process.exit(0);
    } catch (err) {
      console.error("Error during shutdown:", err);
      process.exit(1);
    }
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

main().catch((err) => {
  console.error("Fatal error during startup:", err);
  process.exit(1);
});
