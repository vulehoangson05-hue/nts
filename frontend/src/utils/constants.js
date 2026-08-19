export const STATUS_COLORS = {
  pending: {
    bg: 'bg-yellow-100',
    border: 'border-yellow-500',
    text: 'text-yellow-800',
    badge: 'bg-yellow-500',
    hex: '#eab308',
  },
  queued: {
    bg: 'bg-blue-100',
    border: 'border-blue-500',
    text: 'text-blue-800',
    badge: 'bg-blue-500',
    hex: '#3b82f6',
  },
  processing: {
    bg: 'bg-purple-100',
    border: 'border-purple-500',
    text: 'text-purple-800',
    badge: 'bg-purple-500',
    hex: '#a855f7',
  },
  sent: {
    bg: 'bg-green-100',
    border: 'border-green-500',
    text: 'text-green-800',
    badge: 'bg-green-500',
    hex: '#22c55e',
  },
  failed: {
    bg: 'bg-red-100',
    border: 'border-red-500',
    text: 'text-red-800',
    badge: 'bg-red-500',
    hex: '#ef4444',
  },
  delayed: {
    bg: 'bg-orange-100',
    border: 'border-orange-500',
    text: 'text-orange-800',
    badge: 'bg-orange-500',
    hex: '#f97316',
  },
  cancelled: {
    bg: 'bg-gray-100',
    border: 'border-gray-500',
    text: 'text-gray-800',
    badge: 'bg-gray-500',
    hex: '#6b7280',
  },
};

export const STATUS_LABELS = {
  pending: 'Chờ xử lý',
  queued: 'Trong queue',
  processing: 'Đang gửi',
  sent: 'Gửi thành công',
  failed: 'Gửi thất bại',
  delayed: 'Đang chờ',
  cancelled: 'Đã hủy',
};

export const STATUS_EMOJIS = {
  pending: '🟡',
  queued: '🔵',
  processing: '🟣',
  sent: '🟢',
  failed: '🔴',
  delayed: '🟠',
  cancelled: '⚪',
};
