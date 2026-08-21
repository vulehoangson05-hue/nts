import { prisma } from '../db/prisma';

export interface CreateLogParams {
  traceId: string;
  channel: string;
  status: string;
  errorDetail?: string;
  scheduledFor?: Date;
}

export async function createLog(params: CreateLogParams): Promise<void> {
  await prisma.notificationLog.create({
    data: {
      traceId: params.traceId,
      channel: params.channel,
      status: params.status,
      errorDetail: params.errorDetail,
      scheduledFor: params.scheduledFor,
    },
  });
}

export interface QueryLogsFilters {
  traceId?: string;
  status?: string;
  channel?: string;
  page?: number;
  limit?: number;
}

export async function queryLogs(filters: QueryLogsFilters) {
  const page = filters.page || 1;
  const limit = filters.limit || 20;
  const skip = (page - 1) * limit;

  const where: any = {};

  if (filters.traceId) {
    where.traceId = filters.traceId;
  }

  if (filters.status) {
    where.status = filters.status;
  }

  if (filters.channel) {
    where.channel = filters.channel;
  }

  const [data, total] = await Promise.all([
    prisma.notificationLog.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.notificationLog.count({ where }),
  ]);

  return { data, total, page, limit };
}
