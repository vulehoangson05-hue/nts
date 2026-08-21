import { Job } from "bullmq";
import nodemailer from "nodemailer";
import { getSystemConfigFromCache } from "../cache/systemConfig.cache";
import { prisma } from "../db/prisma";
import { createLog } from "../services/log.service";

export async function sendEmail(job: Job): Promise<void> {
  const config = await getSystemConfigFromCache();

  if (!config?.smtpHost || !config?.smtpUser || !config?.smtpPass) {
    throw new Error("Missing SMTP Configuration");
  }

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: 587,
    secure: false,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass,
    },
  });

  // 1. Lấy danh sách recipient đang hoạt động
  const activeRecipients = await prisma.testRecipient.findMany({
    where: {
      isActive: true,
    },
  });

  // 2. Lọc chính xác những recipient có địa chỉ email hợp lệ
  const recipients = activeRecipients.filter(
    (r) => r.email && r.email.trim() !== "",
  );

  if (recipients.length === 0) {
    console.log("No valid email recipients found. Skipping.");
    return;
  }

  // Đặt tiêu đề mặc định nếu payload không truyền header
  const emailHeader = job.data.header?.trim() || "System Notification";

  try {
    for (const recipient of recipients) {
      await transporter.sendMail({
        from: config.smtpUser,
        to: recipient.email!,
        subject: `🔔 ${emailHeader}`,
        html: `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px; background-color: #ffffff;">
      <h2 style="color: #1e293b; border-bottom: 2px solid #3b82f6; padding-bottom: 12px; margin-top: 0; font-size: 20px;">${emailHeader}</h2>
      <p style="font-size: 15px; color: #334155; line-height: 1.6; margin: 20px 0; white-space: pre-wrap;">${job.data.content}</p>
      <hr style="border: none; border-top: 1px solid #f1f5f9; margin: 24px 0;" />
      <p style="font-size: 12px; color: #94a3b8; text-align: center; margin-bottom: 0;">This is an automated message from NTS Notification Service. Please do not reply directly to this email.</p>
    </div>
  `,
      });
    }

    await createLog({
      traceId: job.data.traceId,
      channel: "EMAIL",
      status: "SENT",
      scheduledFor: job.data.scheduledAt
        ? new Date(job.data.scheduledAt)
        : undefined,
    });
  } catch (err: any) {
    await createLog({
      traceId: job.data.traceId,
      channel: "EMAIL",
      status: "FAILED",
      errorDetail: err.message || String(err),
      scheduledFor: job.data.scheduledAt
        ? new Date(job.data.scheduledAt)
        : undefined,
    });
    throw err;
  }
}
