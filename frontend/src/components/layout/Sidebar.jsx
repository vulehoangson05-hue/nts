const menuItems = [
  { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
  { id: 'queue', label: '📥 Queue', icon: '📥' },
  { id: 'history', label: '📜 Lịch sử', icon: '📜' },
  { id: 'settings', label: '⚙️ Cấu hình', icon: '⚙️' },
];

export default function Sidebar({ currentPage, onNavigate }) {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h1 className="text-lg font-bold">📬 Notification Flow</h1>
        <p className="text-xs text-gray-400 mt-1">Visualizer</p>
      </div>

      <nav className="flex-1 py-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
              currentPage === item.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span>Hệ thống đang hoạt động</span>
        </div>
      </div>
    </aside>
  );
}
