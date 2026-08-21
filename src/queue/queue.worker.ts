import { Worker, Job } from "bullmq";
import { createRedisConnection } from "../config/redis";
import { sendEmail } from "../workers/email.worker";
import { sendTelegram } from "../workers/telegram.worker";
import { sendDiscord } from "../workers/discord.worker";

export function startWorkers(): void {
  const notificationWorker = new Worker(
    "notification-queue",
    async (job: Job) => {
      // Phân loại channel trực tiếp trong 1 Worker duy nhất
      switch (job.data.channel) {
        case "EMAIL":
          await sendEmail(job);
          break;
        case "TELEGRAM":
          await sendTelegram(job);
          break;
        case "DISCORD":
          await sendDiscord(job);
          break;
        default:
          throw new Error(`Unsupported channel: ${job.data.channel}`);
      }
    },
    {
      connection: createRedisConnection(),
      concurrency: 5,
    },
  );

  notificationWorker.on("completed", (job: Job) => {
    console.log(`✅ ${job.data.channel} job ${job.id} completed`);
  });

  notificationWorker.on("failed", (job: Job | undefined, err: Error) => {
    console.error(`❌ Job ${job?.id} failed:`, err);
  });
}
