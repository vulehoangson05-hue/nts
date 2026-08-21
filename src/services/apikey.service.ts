import crypto from "crypto";
import { prisma } from "../db/prisma";
import { sha256 } from "../utils/hash";

export async function generateApiKey(
  name: string,
): Promise<{ rawKey: string; id: string }> {
  const rawKey = `nts_${crypto.randomBytes(32).toString("hex")}`;
  const keyHash = sha256(rawKey);

  const apiKey = await prisma.apiKey.create({
    data: {
      name,
      keyHash,
    },
  });

  return { rawKey, id: apiKey.id };
}

export async function toggleApiKey(id: string): Promise<void> {
  const apiKey = await prisma.apiKey.findUnique({ where: { id } });

  if (!apiKey) {
    throw new Error("API Key not found");
  }

  await prisma.apiKey.update({
    where: { id },
    data: { isActive: !apiKey.isActive },
  });
}

export async function listApiKeys() {
  return prisma.apiKey.findMany({
    select: {
      id: true,
      name: true,
      lastUsedAt: true,
      isActive: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function clearAllApiKeys(): Promise<void> {
  await prisma.apiKey.deleteMany({});
}

export async function deleteApiKey(id: string): Promise<void> {
  await prisma.apiKey.delete({
    where: { id },
  });
}
