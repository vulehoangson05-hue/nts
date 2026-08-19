import { MarkerType } from 'reactflow';
import { STATUS_COLORS } from './constants';

export function buildFlowNodes(notifications, queueStats) {
  const nodes = [];
  const edges = [];

  // Node gốc: Tạo thông báo
  nodes.push({
    id: 'create',
    type: 'custom',
    position: { x: 50, y: 250 },
    data: { label: '📝 Tạo Thông Báo', type: 'source' },
  });

  // Node Queue
  nodes.push({
    id: 'queue',
    type: 'custom',
    position: { x: 350, y: 250 },
    data: {
      label: '📥 Queue',
      type: 'queue',
      waiting: queueStats?.waiting || 0,
      delayed: queueStats?.delayed || 0,
    },
  });

  // Node Worker
  nodes.push({
    id: 'worker',
    type: 'custom',
    position: { x: 650, y: 250 },
    data: {
      label: '⚙️ Worker',
      type: 'worker',
      active: queueStats?.active || 0,
    },
  });

  // Node Email (đích)
  nodes.push({
    id: 'email',
    type: 'custom',
    position: { x: 950, y: 250 },
    data: { label: '📧 Email', type: 'destination' },
  });

  // Edges chính
  edges.push(
    {
      id: 'e1',
      source: 'create',
      target: 'queue',
      animated: true,
      style: { stroke: '#3b82f6', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: 'e2',
      source: 'queue',
      target: 'worker',
      animated: true,
      style: { stroke: '#a855f7', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: 'e3',
      source: 'worker',
      target: 'email',
      animated: true,
      style: { stroke: '#22c55e', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed },
    }
  );

  // Thêm nodes cho từng notification
  notifications.forEach((n, index) => {
    const yPos = 400 + index * 80;
    nodes.push({
      id: `notif-${n.id}`,
      type: 'notification',
      position: { x: 350, y: yPos },
      data: { notification: n },
    });

    // Edge từ create → notification
    edges.push({
      id: `e-create-${n.id}`,
      source: 'create',
      target: `notif-${n.id}`,
      animated: n.status === 'processing',
      style: { stroke: getStatusColor(n.status), strokeWidth: 1.5 },
      markerEnd: { type: MarkerType.ArrowClosed },
    });

    // Edge từ notification → queue hoặc email tùy trạng thái
    if (n.status === 'sent') {
      edges.push({
        id: `e-${n.id}-email`,
        source: `notif-${n.id}`,
        target: 'email',
        style: { stroke: '#22c55e', strokeWidth: 1.5 },
        label: `${(n.latency_ms / 1000).toFixed(2)}s`,
        markerEnd: { type: MarkerType.ArrowClosed },
      });
    } else if (n.status === 'failed') {
      edges.push({
        id: `e-${n.id}-failed`,
        source: `notif-${n.id}`,
        target: 'email',
        style: { stroke: '#ef4444', strokeWidth: 1.5, strokeDasharray: '5 5' },
        label: '✗',
        markerEnd: { type: MarkerType.ArrowClosed },
      });
    } else {
      edges.push({
        id: `e-${n.id}-queue`,
        source: `notif-${n.id}`,
        target: 'queue',
        style: { stroke: getStatusColor(n.status), strokeWidth: 1.5 },
        markerEnd: { type: MarkerType.ArrowClosed },
      });
    }
  });

  return { nodes, edges };
}

export function getStatusColor(status) {
  return STATUS_COLORS[status]?.hex || '#6b7280';
}
