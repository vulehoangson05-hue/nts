import { Handle, Position } from 'reactflow';

export default function EmailNode({ data }) {
  return (
    <div className="p-4 rounded-lg border-2 border-green-500 bg-green-50 shadow-md min-w-[180px]">
      <Handle type="target" position={Position.Left} />
      <div className="font-bold text-sm text-green-800">📧 Email</div>
      <div className="mt-2 text-xs text-green-600">
        {data.sentCount || 0} đã gửi
      </div>
      <div className="mt-1 text-xs text-red-600">
        {data.failedCount || 0} thất bại
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
