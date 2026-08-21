import crypto from 'crypto';

export function generateTraceId(): string {
  return crypto.randomUUID();
}
