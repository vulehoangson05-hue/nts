import { useState } from 'react';
import QueueStats from './QueueStats';
import QueueItem from './QueueItem';
import { useQueueData } from '../../hooks/useQueueData';

export default function QueuePanel() {
  const { stats, jobs, loading, error } = useQueueData();
  const [filter, setFilter] = useState('waiting');

  const filters = ['waiting', 'active', 'delayed', 'completed', 'failed'];

  return (
    <div className="space-y-6">
      <QueueStats stats={stats} />

      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">📋 Danh sách Jobs</h3>
        </div>

        <div className="px-6 py-3 border-b border-gray-200 flex gap-2">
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
              {f}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-3">
          {loading && <div className="text-center text-gray-500 py-8">Đang tải...</div>}
          {error && <div className="text-center text-red-500 py-8">{error}</div>}
          {!loading && !error && jobs.length === 0 && (
            <div className="text-center text-gray-400 py-8">
              Không có job nào trong trạng thái này
            </div>
          )}
          {jobs.map((job) => (
            <QueueItem key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
}
