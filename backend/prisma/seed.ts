import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { seedDepartments } from '../src/departments/departments.seed.js';
import {
  SEED_DEFAULT_PASSWORD,
  seedUsersAndHods,
} from '../src/users/users.seed.js';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding departments...');
  const departmentIds = await seedDepartments(prisma);

  console.log('Seeding users, roles, and department HODs...');
  await seedUsersAndHods(prisma, departmentIds);

  console.log(
    `Seed completed successfully. Default password for seeded accounts: ${SEED_DEFAULT_PASSWORD}`,
  );
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
