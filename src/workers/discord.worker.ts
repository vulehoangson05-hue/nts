import { Job } from "bullmq";
import { getSystemConfigFromCache } from "../cache/systemConfig.cache";
import { prisma } from "../db/prisma";
import { createLog } from "../services/log.service";

export async function sendDiscord(job: Job): Promise<void> {
  const config = await getSystemConfigFromCache();
  const botToken = config?.discordBotToken;

  if (!botToken) {
    throw new Error("Discord Bot Token is not configured");
  }

  // 1. Lấy danh sách recipient đang active
  const activeRecipients = await prisma.testRecipient.findMany({
    where: { isActive: true },
  });

  // 2. Lọc chính xác những recipient có discordId hợp lệ
  const recipients = activeRecipients.filter(
    (r) => r.discordId && r.discordId.trim() !== "",
  );

  if (recipients.length === 0) {
    console.log("No valid Discord recipients found. Skipping.");
    return;
  }

  // Lấy header từ payload hoặc gán mặc định
  const discordHeader = job.data.header?.trim() || "System Notification";

  try {
    for (const recipient of recipients) {
      const response = await fetch(
        `https://discord.com/api/v10/channels/${recipient.discordId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bot ${botToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            embeds: [
              {
                title: `🔔 ${discordHeader}`,
                description: job.data.content,
                color: 3447003,
                timestamp: new Date().toISOString(),
                footer: {
                  text: "NTS Notification Service",
                },
              },
            ],
          }),
        },
      );

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Discord API error: ${response.status} ${errorData}`);
      }
    }

    await createLog({
      traceId: job.data.traceId,
      channel: "DISCORD",
      status: "SENT",
      scheduledFor: job.data.scheduledAt
        ? new Date(job.data.scheduledAt)
        : undefined,
    });
  } catch (err: any) {
    await createLog({
      traceId: job.data.traceId,
      channel: "DISCORD",
      status: "FAILED",
      errorDetail: err.message || String(err),
      scheduledFor: job.data.scheduledAt
        ? new Date(job.data.scheduledAt)
        : undefined,
    });
    throw err;
  }
}
