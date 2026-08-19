import { useState } from 'react';
import SchedulePicker from './SchedulePicker';
import { createNotification } from '../../services/api';

export default function CreateNotificationForm({ onCreated, onClose }) {
  const [form, setForm] = useState({
    title: '',
    content: '',
    recipient_email: '',
    send_type: 'now',
    scheduled_at: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Validate scheduled time
      if (form.send_type === 'scheduled') {
        const scheduledTime = new Date(form.scheduled_at).getTime();
        if (scheduledTime <= Date.now()) {
          setError('⚠️ Thời gian lên lịch phải ở tương lai!');
          setSubmitting(false);
          return;
        }
      }

      const result = await createNotification(form);
      onCreated(result.data);
      setForm({
        title: '',
        content: '',
        recipient_email: '',
        send_type: 'now',
        scheduled_at: '',
      });
      if (onClose) onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Không thể tạo thông báo');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tiêu đề <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="VD: Chào mừng bạn đến với hệ thống"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nội dung <span className="text-red-500">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Nội dung email..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email người nhận <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          required
          value={form.recipient_email}
          onChange={(e) => setForm({ ...form, recipient_email: e.target.value })}
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="user@example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Loại gửi</label>
        <div className="flex gap-4 mt-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="send_type"
              checked={form.send_type === 'now'}
              onChange={() => setForm({ ...form, send_type: 'now' })}
              className="text-blue-600"
            />
            <span className="text-sm">Gửi ngay</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="send_type"
              checked={form.send_type === 'scheduled'}
              onChange={() => setForm({ ...form, send_type: 'scheduled' })}
              className="text-blue-600"
            />
            <span className="text-sm">Gửi trễ (lên lịch)</span>
          </label>
        </div>
      </div>

      {form.send_type === 'scheduled' && (
        <SchedulePicker
          value={form.scheduled_at}
          onChange={(val) => setForm({ ...form, scheduled_at: val })}
        />
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {submitting ? 'Đang xử lý...' : form.send_type === 'scheduled' ? '📅 Lên lịch gửi' : '📤 Gửi ngay'}
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Hủy
          </button>
        )}
      </div>
    </form>
  );
}
