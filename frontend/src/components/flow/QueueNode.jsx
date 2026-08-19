import { Handle, Position } from 'reactflow';

export default function QueueNode({ data }) {
  return (
    <div className="p-4 rounded-lg border-2 border-blue-500 bg-blue-50 shadow-md min-w-[180px]">
      <Handle type="target" position={Position.Left} />
      <div className="font-bold text-sm text-blue-800">📥 Queue</div>
      <div className="mt-2 space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-blue-600">Waiting:</span>
          <span className="font-bold text-blue-800">{data.waiting || 0}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-orange-600">Delayed:</span>
          <span className="font-bold text-orange-800">{data.delayed || 0}</span>
        </div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
