import { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../db/prisma';
import { sha256 } from '../utils/hash';

export async function apiKeyMiddleware(request: FastifyRequest, reply: FastifyReply) {
  const apiKey = request.headers['x-api-key'] as string | undefined;

  if (!apiKey) {
    return reply.code(401).send({ error: 'Missing x-api-key header' });
  }

  const keyHash = sha256(apiKey);

  const apiKeyRecord = await prisma.apiKey.findUnique({
    where: { keyHash },
  });

  if (!apiKeyRecord || !apiKeyRecord.isActive) {
    return reply.code(401).send({ error: 'Invalid or inactive API key' });
  }

  // Fire-and-forget update lastUsedAt (don't block request)
  prisma.apiKey
    .update({
      where: { id: apiKeyRecord.id },
      data: { lastUsedAt: new Date() },
    })
    .catch((err) => {
      console.error('Failed to update lastUsedAt:', err);
    });
}
