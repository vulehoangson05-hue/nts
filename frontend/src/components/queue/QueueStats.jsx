export default function QueueStats({ stats }) {
  const items = [
    { label: 'Waiting', value: stats.waiting, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active', value: stats.active, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Delayed', value: stats.delayed, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Completed', value: stats.completed, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Failed', value: stats.failed, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="grid grid-cols-5 gap-4">
      {items.map((item) => (
        <div key={item.label} className={`${item.bg} rounded-lg p-4 text-center`}>
          <div className={`text-2xl font-bold ${item.color}`}>{item.value}</div>
          <div className="text-xs text-gray-500 mt-1">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
