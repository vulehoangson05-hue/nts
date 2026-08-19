import { Handle, Position } from 'reactflow';
import { STATUS_COLORS, STATUS_LABELS } from '../../utils/constants';
import { formatLatency } from '../../utils/formatters';

export default function NotificationNode({ data }) {
  const { notification } = data;
  const colors = STATUS_COLORS[notification.status] || STATUS_COLORS.pending;

  return (
    <div className={`p-3 rounded-lg border-2 shadow-md min-w-[220px] ${colors.bg} ${colors.border}`}>
      <Handle type="target" position={Position.Left} />
      <div className="font-bold text-sm text-gray-800">{notification.title}</div>
      <div className="text-xs mt-1 text-gray-600 truncate">{notification.recipient_email}</div>
      <div className="flex items-center gap-2 mt-2">
        <span className={`text-xs font-semibold uppercase ${colors.text}`}>
          {STATUS_LABELS[notification.status] || notification.status}
        </span>
        {notification.latency_ms && (
          <span className="text-xs bg-white/50 px-2 py-0.5 rounded">
            ⏱ {formatLatency(notification.latency_ms)}
          </span>
        )}
      </div>
      {notification.scheduled_at && notification.status === 'delayed' && (
        <div className="text-xs mt-1 text-gray-600">
          ⏰ Gửi lúc: {new Date(notification.scheduled_at).toLocaleString('vi-VN')}
        </div>
      )}
      {notification.error_message && (
        <div className="text-xs mt-1 text-red-600 truncate" title={notification.error_message}>
          ❌ {notification.error_message}
        </div>
      )}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
