import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { seedDepartments } from '../src/departments/departments.seed.js';
import {
  seedPermissionCatalog,
  seedRolePermissions,
} from '../src/auth/permissions/permissions.seed.js';
import { seedGearModules } from '../src/master-data/gear-modules/gear-modules.seed.js';
import { seedReasons } from '../src/master-data/reasons/reasons.seed.js';
import {
  SEED_ADMIN_EMAIL,
  SEED_ADMIN_PASSWORD,
  SEED_DEFAULT_PASSWORD,
  SEED_EXAMPLE_EMAIL,
  seedUsersAndHods,
} from '../src/users/users.seed.js';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding permission catalog...');
  await seedPermissionCatalog(prisma);

  console.log('Seeding default role permissions...');
  await seedRolePermissions(prisma);

  console.log('Seeding departments...');
  const departmentIds = await seedDepartments(prisma);

  console.log('Seeding users, roles, and department HODs...');
  await seedUsersAndHods(prisma, departmentIds);

  console.log('Seeding Gear modules...');
  await seedGearModules(prisma);

  console.log('Seeding rejection and decline reasons...');
  await seedReasons(prisma);

  console.log('Seed completed successfully.');
  console.log(`Judges admin: ${SEED_ADMIN_EMAIL} / ${SEED_ADMIN_PASSWORD}`);
  console.log(`Example requester: ${SEED_EXAMPLE_EMAIL} / ${SEED_DEFAULT_PASSWORD}`);
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
