import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';
import { sha256 } from '../src/utils/hash';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create default API Key
  const rawKey = `nts_${crypto.randomBytes(32).toString('hex')}`;
  const keyHash = sha256(rawKey);

  await prisma.apiKey.create({
    data: {
      name: 'Default Admin Key',
      keyHash,
    },
  });

  console.log('🔑 API Key created:');
  console.log(`   Raw Key: ${rawKey}`);
  console.log('   ⚠️  Save this key now! It will not be shown again.');

  // Create default SystemConfig
  await prisma.systemConfig.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      smtpHost: null,
      smtpUser: null,
      smtpPass: null,
      telegramBotToken: null,
      discordBotToken: null,
    },
  });

  console.log('⚙️  Default SystemConfig created');

  // Create sample test recipients
  await prisma.testRecipient.createMany({
    data: [
      {
        name: 'Test Email Recipient',
        email: 'test@example.com',
      },
      {
        name: 'Test Telegram Recipient',
        telegramChatId: '123456789',
      },
      {
        name: 'Test Discord Recipient',
        discordId: '123456789012345678',
      },
    ],
  });

  console.log('👥 Sample test recipients created');
  console.log('✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
