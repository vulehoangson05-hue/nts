import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';
import { sha256 } from '../src/utils/hash';

const prisma = new PrismaClient();

async function main() {
  const name = process.argv[2] || 'Generated Key';

  const rawKey = `nts_${crypto.randomBytes(32).toString('hex')}`;
  const keyHash = sha256(rawKey);

  await prisma.apiKey.create({
    data: {
      name,
      keyHash,
    },
  });

  console.log('🔑 API Key generated successfully:');
  console.log(`   Name: ${name}`);
  console.log(`   Raw Key: ${rawKey}`);
  console.log('   ⚠️  Save this key now! It will not be shown again.');
}

main()
  .catch((e) => {
    console.error('❌ Failed to generate key:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
