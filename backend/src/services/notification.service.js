const NotificationModel = require("../models/notification.model");
const queueService = require("./queue.service");
const { getIO } = require("../socket");

class NotificationService {
  async createNotification({
    title,
    content,
    recipient_email,
    send_type,
    scheduled_at,
  }) {
    // Validate
    if (!title || !content || !recipient_email) {
      throw new Error("Thiếu thông tin bắt buộc");
    }

    if (!recipient_email.includes("@")) {
      throw new Error("Email không hợp lệ");
    }

    // Create in DB - ĐÃ THÊM AWAIT
    const notification = await NotificationModel.create({
      title,
      content,
      recipient_email,
      send_type,
      scheduled_at,
    });

    const io = getIO();
    io.emit("notification:created", { notification });

    try {
      let job;
      if (send_type === "scheduled") {
        // Add scheduled job
        job = await queueService.addScheduledJob(notification, scheduled_at);
        await NotificationModel.updateStatus(notification.id, "delayed", {
          queue_job_id: job.id,
        });
        io.emit("notification:queued", {
          notification: await NotificationModel.findById(notification.id), // ĐÃ THÊM AWAIT
          queuePosition: "delayed",
        });
      } else {
        // Add immediate job
        job = await queueService.addImmediateJob(notification);
        await NotificationModel.updateStatus(notification.id, "queued", {
          queue_job_id: job.id,
        });
        io.emit("notification:queued", {
          notification: await NotificationModel.findById(notification.id), // ĐÃ THÊM AWAIT
          queuePosition: "waiting",
        });
      }

      return await NotificationModel.findById(notification.id); // ĐÃ THÊM AWAIT
    } catch (error) {
      await NotificationModel.updateStatus(notification.id, "failed", {
        error_message: `Không thể thêm vào queue: ${error.message}`,
      });
      throw error;
    }
  }

  async getAllNotifications({ status, limit, offset }) {
    return NotificationModel.findAll({ status, limit, offset });
  }

  async getNotificationById(id) {
    // ĐÃ THÊM AWAIT
    const notification = await NotificationModel.findById(id);
    if (!notification) {
      throw new Error("Không tìm thấy thông báo");
    }
    return notification;
  }

  async cancelNotification(id) {
    const notification = await this.getNotificationById(id);

    if (notification.status === "sent" || notification.status === "failed") {
      throw new Error("Không thể hủy thông báo đã xử lý");
    }

    // Remove from queue if possible
    if (notification.queue_job_id) {
      try {
        const job = await queueService.notificationQueue.getJob(
          notification.queue_job_id,
        );
        if (job) {
          await job.remove();
        }
      } catch (e) {
        // Job might already be processed
      }
    }

    // ĐÃ THÊM AWAIT
    const updated = await NotificationModel.updateStatus(id, "cancelled");
    const io = getIO();
    io.emit("notification:cancelled", { notificationId: id });

    return updated;
  }

  async retryNotification(id) {
    const notification = await this.getNotificationById(id);

    if (notification.status !== "failed") {
      throw new Error("Chỉ có thể thử lại thông báo thất bại");
    }

    // Reset and re-add to queue - ĐÃ THÊM AWAIT
    const reset = await NotificationModel.updateStatus(id, "pending", {
      error_message: null,
    });

    const job = await queueService.addImmediateJob(reset);

    // ĐÃ THÊM AWAIT
    const updated = await NotificationModel.updateStatus(id, "queued", {
      queue_job_id: job.id,
    });

    const io = getIO();
    io.emit("notification:queued", {
      notification: updated,
      queuePosition: "waiting",
    });

    return updated;
  }

  async getStats() {
    return NotificationModel.getStats();
  }
}

module.exports = new NotificationService();
