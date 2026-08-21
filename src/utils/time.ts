export function calculateDelay(scheduledAt: Date): number {
  return scheduledAt.getTime() - Date.now();
}

export function formatRemainingTime(ms: number): string {
  if (ms <= 0) return '0 phút';

  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const parts: string[] = [];
  if (days > 0) parts.push(`${days} ngày`);
  if (hours > 0) parts.push(`${hours} giờ`);
  if (minutes > 0) parts.push(`${minutes} phút`);

  return parts.join(', ');
}
