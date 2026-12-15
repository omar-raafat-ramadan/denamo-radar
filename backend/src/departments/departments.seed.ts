import { PrismaClient } from '@prisma/client';

export const DEFAULT_DEPARTMENTS = [
  'Engineering',
  'Product',
  'Operations',
  'Finance',
  'Human Resources',
  'Supply Chain',
] as const;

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
