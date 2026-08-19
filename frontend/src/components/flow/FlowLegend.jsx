import { STATUS_COLORS, STATUS_LABELS } from '../../utils/constants';

export default function FlowLegend() {
  const statuses = ['pending', 'queued', 'processing', 'sent', 'failed', 'delayed'];

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Chú thích trạng thái</h3>
      <div className="space-y-2">
        {statuses.map((status) => (
          <div key={status} className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${STATUS_COLORS[status].badge}`}></span>
            <span className="text-xs text-gray-600">{STATUS_LABELS[status]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
