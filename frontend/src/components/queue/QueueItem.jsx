import StatusBadge from '../common/StatusBadge';
import { formatDateTime, formatLatency } from '../../utils/formatters';

export default function QueueItem({ job }) {
  const data = job.data || {};

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-800">{data.title || 'Không có tiêu đề'}</span>
            <StatusBadge status={job.status || 'pending'} />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            📧 {data.recipient || 'N/A'}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-400">Job ID</div>
          <div className="text-xs font-mono text-gray-600">{job.id}</div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
        <span>🕐 Tạo: {formatDateTime(job.timestamp)}</span>
        {job.attemptsMade > 0 && (
          <span>🔄 Lần thử: {job.attemptsMade}</span>
        )}
        {job.returnvalue?.latencyMs && (
          <span>⏱ Độ trễ: {formatLatency(job.returnvalue.latencyMs)}</span>
        )}
        {job.failedReason && (
          <span className="text-red-600">❌ {job.failedReason}</span>
        )}
      </div>
    </div>
  );
}
