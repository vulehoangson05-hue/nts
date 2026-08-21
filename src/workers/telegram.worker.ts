import { Job } from "bullmq";
import { getSystemConfigFromCache } from "../cache/systemConfig.cache";
import { prisma } from "../db/prisma";
import { createLog } from "../services/log.service";

export async function sendTelegram(job: Job): Promise<void> {
  const config = await getSystemConfigFromCache();

  if (!config?.telegramBotToken) {
    throw new Error("Missing Telegram Configuration");
  }

  // 1. Lấy danh sách recipient active từ DB
  const activeRecipients = await prisma.testRecipient.findMany({
    where: { isActive: true },
  });

  // 2. Lọc chính xác những recipient có telegramChatId hợp lệ
  const recipients = activeRecipients
    .filter((r) => r.telegramChatId && r.telegramChatId.trim() !== "")
    .map((r) => ({ telegramChatId: r.telegramChatId! }));

  if (recipients.length === 0) {
    console.log("No valid Telegram recipients found. Skipping.");
    return;
  }

  // Lấy header từ payload hoặc gán mặc định
  const telegramHeader = job.data.header?.trim() || "System Notification";

  try {
    for (const recipient of recipients) {
      const url = `https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: recipient.telegramChatId,
          text: `<b>🔔 ${telegramHeader.toUpperCase()}</b>\n\n${job.data.content}`,
          parse_mode: "HTML",
        }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Telegram API error: ${response.status} ${errorBody}`);
      }
    }

    await createLog({
      traceId: job.data.traceId,
      channel: "TELEGRAM",
      status: "SENT",
      scheduledFor: job.data.scheduledAt
        ? new Date(job.data.scheduledAt)
        : undefined,
    });
  } catch (err: any) {
    await createLog({
      traceId: job.data.traceId,
      channel: "TELEGRAM",
      status: "FAILED",
      errorDetail: err.message || String(err),
      scheduledFor: job.data.scheduledAt
        ? new Date(job.data.scheduledAt)
        : undefined,
    });
    throw err;
  }
}
