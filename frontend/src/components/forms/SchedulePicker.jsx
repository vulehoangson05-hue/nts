import { useState } from 'react';
import { formatDuration } from '../../utils/formatters';

export default function SchedulePicker({ value, onChange }) {
  const [warning, setWarning] = useState(null);

  const handleChange = (e) => {
    const newValue = e.target.value;
    onChange(newValue);

    if (newValue) {
      const scheduledTime = new Date(newValue).getTime();
      const now = Date.now();
      const diff = scheduledTime - now;

      if (diff <= 0) {
        setWarning('⚠️ Thời gian lên lịch phải ở tương lai!');
      } else {
        setWarning(`⏱ Thông báo sẽ được gửi sau ${formatDuration(diff)}`);
      }
    } else {
      setWarning(null);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Thời điểm gửi
      </label>
      <input
        type="datetime-local"
        step="1"
        value={value}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {warning && (
        <p className={`mt-2 text-sm ${warning.includes('⚠️') ? 'text-red-600' : 'text-blue-600'}`}>
          {warning}
        </p>
      )}
    </div>
  );
}
