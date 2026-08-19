import QueuePanel from '../components/queue/QueuePanel';

export default function QueuePage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">📥 Queue Management</h2>
        <p className="text-gray-500 mt-1">Theo dõi và quản lý hàng đợi thông báo</p>
      </div>
      <QueuePanel />
    </div>
  );
}
