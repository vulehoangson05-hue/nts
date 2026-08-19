import { useState } from 'react';
import StatusBadge from '../components/common/StatusBadge';
import { useNotifications } from '../hooks/useNotifications';
import { formatDateTime, formatLatency } from '../utils/formatters';

export default function HistoryPage() {
  const { notifications, loading, error, cancel, retry } = useNotifications();
  const [filter, setFilter] = useState('all');

  const filteredNotifications = filter === 'all'
    ? notifications
    : notifications.filter((n) => n.status === filter);

  const filters = ['all', 'pending', 'queued', 'processing', 'sent', 'failed', 'delayed', 'cancelled'];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">📜 Lịch sử thông báo</h2>
        <p className="text-gray-500 mt-1">Xem toàn bộ lịch sử gửi thông báo</p>
      </div>

      <div className="mb-4 flex gap-2 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f === 'all' ? 'Tất cả' : f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiêu đề</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Loại gửi</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thời gian tạo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Độ trễ</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  Đang tải...
                </td>
              </tr>
            )}
            {error && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-red-500">
                  {error}
                </td>
              </tr>
            )}
            {!loading && !error && filteredNotifications.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-400">
                  Không có thông báo nào
                </td>
              </tr>
            )}
            {filteredNotifications.map((n) => (
              <tr key={n.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-800">{n.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{n.id}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{n.recipient_email}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={n.status} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {n.send_type === 'scheduled' ? '📅 Lên lịch' : '⚡ Gửi ngay'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatDateTime(n.created_at)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatLatency(n.latency_ms)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {n.status === 'failed' && (
                      <button
                        onClick={() => retry(n.id)}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                      >
                        🔄 Thử lại
                      </button>
                    )}
                    {(n.status === 'pending' || n.status === 'queued' || n.status === 'delayed') && (
                      <button
                        onClick={() => cancel(n.id)}
                        className="text-xs text-red-600 hover:text-red-800 font-medium"
                      >
                        ✕ Hủy
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
