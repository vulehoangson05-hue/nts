import { useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  MarkerType,
} from 'reactflow';
import NotificationNode from './NotificationNode';
import QueueNode from './QueueNode';
import EmailNode from './EmailNode';
import { buildFlowNodes } from '../../utils/flowBuilder';

const nodeTypes = {
  notification: NotificationNode,
  queue: QueueNode,
  email: EmailNode,
  custom: ({ data }) => (
    <div className="p-4 rounded-lg border-2 border-gray-400 bg-white shadow-md min-w-[160px] text-center">
      <div className="font-bold text-sm text-gray-700">{data.label}</div>
    </div>
  ),
};

export default function FlowCanvas({ notifications, queueStats }) {
  const { nodes, edges } = useMemo(
    () => buildFlowNodes(notifications, queueStats),
    [notifications, queueStats]
  );

  return (
    <div className="h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        defaultEdgeOptions={{
          type: 'smoothstep',
          markerEnd: { type: MarkerType.ArrowClosed },
        }}
      >
        <Background color="#aaa" gap={16} />
        <Controls />
        <MiniMap
          nodeColor={(n) => {
            if (n.type === 'notification') return '#3b82f6';
            if (n.type === 'queue') return '#3b82f6';
            if (n.type === 'email') return '#22c55e';
            return '#6b7280';
          }}
        />
      </ReactFlow>
    </div>
  );
}
