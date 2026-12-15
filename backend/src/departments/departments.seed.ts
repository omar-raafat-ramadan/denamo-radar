import { PrismaClient } from '@prisma/client';

// ------------------------------------------------------------
// MARK: Default Departments
// ------------------------------------------------------------
export const DEFAULT_DEPARTMENTS = [
  'Operations - Fulfilment',
  'Operations - Logistics',
  'Commercial - Sales',
  'Commercial - Procurement',
  'Master Data Management',
  'Finance',
] as const;

// ------------------------------------------------------------
// MARK: Seed Departments
// ------------------------------------------------------------
export async function seedDepartments(
  prisma: PrismaClient,
): Promise<Record<string, string>> {
  const departmentIds: Record<string, string> = {};

  for (const name of DEFAULT_DEPARTMENTS) {
    const dept = await prisma.department.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    departmentIds[name] = dept.id;
  }

  return departmentIds;
}
