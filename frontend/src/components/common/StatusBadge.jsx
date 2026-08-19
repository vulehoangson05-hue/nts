import { STATUS_COLORS, STATUS_LABELS, STATUS_EMOJIS } from '../../utils/constants';

export default function StatusBadge({ status }) {
  const colors = STATUS_COLORS[status] || STATUS_COLORS.pending;
  const label = STATUS_LABELS[status] || status;
  const emoji = STATUS_EMOJIS[status] || '⚪';

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text} border ${colors.border}`}>
      <span>{emoji}</span>
      {label}
    </span>
  );
}
