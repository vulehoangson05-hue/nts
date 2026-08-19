import { useState } from 'react';
import FlowCanvas from '../components/flow/FlowCanvas';
import FlowLegend from '../components/flow/FlowLegend';
import CreateNotificationForm from '../components/forms/CreateNotificationForm';
import Modal from '../components/common/Modal';
import Toast from '../components/common/Toast';
import { useNotifications } from '../hooks/useNotifications';
import { useQueueData } from '../hooks/useQueueData';

export default function DashboardPage() {
  const { notifications, create } = useNotifications();
  const { stats } = useQueueData();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [toast, setToast] = useState(null);

  const handleCreated = (notification) => {
    setToast({
      message: `✅ Thông báo "${notification.title}" đã được tạo thành công!`,
      type: 'success',
    });
  };

  return (
    <div className="h-full flex">
      {/* Main flow canvas */}
      <div className="flex-1 relative">
        <FlowCanvas notifications={notifications} queueStats={stats} />

        {/* Floating action button */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="absolute bottom-6 right-6 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <span className="text-xl">✉️</span>
          <span className="font-medium">Tạo thông báo mới</span>
        </button>
      </div>

      {/* Right sidebar with legend */}
      <div className="w-64 p-4 border-l border-gray-200 bg-white">
        <FlowLegend />
      </div>

      {/* Create notification modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="✉️ Tạo thông báo mới"
      >
        <CreateNotificationForm
          onCreated={handleCreated}
          onClose={() => setShowCreateModal(false)}
        />
      </Modal>

      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
