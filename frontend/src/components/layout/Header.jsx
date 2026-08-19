import { useQueueData } from '../../hooks/useQueueData';

export default function Header() {
  const { stats } = useQueueData();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Notification Flow Visualizer</h2>
          <p className="text-sm text-gray-500">Theo dõi luồng thông báo theo thời gian thực</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
            <span className="text-xs text-blue-600 font-medium">Waiting:</span>
            <span className="text-sm font-bold text-blue-700">{stats.waiting}</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-50 px-3 py-2 rounded-lg">
            <span className="text-xs text-purple-600 font-medium">Active:</span>
            <span className="text-sm font-bold text-purple-700">{stats.active}</span>
          </div>
          <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg">
            <span className="text-xs text-green-600 font-medium">Completed:</span>
            <span className="text-sm font-bold text-green-700">{stats.completed}</span>
          </div>
          <div className="flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
            <span className="text-xs text-red-600 font-medium">Failed:</span>
            <span className="text-sm font-bold text-red-700">{stats.failed}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
