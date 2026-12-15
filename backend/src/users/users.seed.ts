import { PrismaClient, Role } from '@prisma/client';
import { PasswordService } from '../auth/services/password.service.js';

export const SEED_ADMIN_EMAIL = 'admin@yourparts.com';
export const SEED_ADMIN_PASSWORD = 'Passw@rd01';
export const SEED_EXAMPLE_EMAIL = 'requester@yourparts.com';
export const SEED_DEFAULT_PASSWORD = 'Password@123';

interface SeedUserInput {
  name: string;
  email: string;
  role: Role;
  department: string;
  hodForDepartments?: string[];
}

// ------------------------------------------------------------
// MARK: Default Users
// ------------------------------------------------------------
const DEFAULT_USERS: SeedUserInput[] = [
  {
    name: 'admin',
    email: SEED_ADMIN_EMAIL,
    role: Role.ADMIN,
    department: 'Master Data Management',
  },
  {
    name: 'Tech HOD',
    email: 'tech.hod@yourparts.com',
    role: Role.TECH_HOD,
    department: 'Master Data Management',
    hodForDepartments: ['Master Data Management'],
  },
  {
    name: 'Operations HOD',
    email: 'ops.hod@yourparts.com',
    role: Role.DEPARTMENT_HOD,
    department: 'Operations - Fulfilment',
    hodForDepartments: ['Operations - Fulfilment', 'Operations - Logistics'],
  },
  {
    name: 'Commercial HOD',
    email: 'commercial.hod@yourparts.com',
    role: Role.DEPARTMENT_HOD,
    department: 'Commercial - Sales',
    hodForDepartments: ['Commercial - Sales', 'Commercial - Procurement'],
  },
  {
    name: 'Finance HOD',
    email: 'finance.hod@yourparts.com',
    role: Role.DEPARTMENT_HOD,
    department: 'Finance',
    hodForDepartments: ['Finance'],
  },
  {
    name: 'Product Owner',
    email: 'po@yourparts.com',
    role: Role.PRODUCT_OWNER,
    department: 'Master Data Management',
  },
  {
    name: 'Engineering Manager',
    email: 'em@yourparts.com',
    role: Role.ENGINEERING_MANAGER,
    department: 'Master Data Management',
  },
  {
    name: 'Senior Developer',
    email: 'dev@yourparts.com',
    role: Role.DEVELOPER,
    department: 'Master Data Management',
  },
  {
    name: 'QA Engineer',
    email: 'qa@yourparts.com',
    role: Role.QA_ENGINEER,
    department: 'Master Data Management',
  },
  {
    name: 'HOD Delegate',
    email: 'delegate@yourparts.com',
    role: Role.HOD_DELEGATE,
    department: 'Operations - Fulfilment',
  },
  {
    name: 'Employee Requester',
    email: 'requester@yourparts.com',
    role: Role.REQUESTER,
    department: 'Operations - Fulfilment',
  },
];

// ------------------------------------------------------------
// MARK: Seed Users & Department HODs
// ------------------------------------------------------------
export async function seedUsersAndHods(
  prisma: PrismaClient,
  departmentIds: Record<string, string>,
): Promise<void> {
  const passwordService = new PasswordService();
  const adminPasswordHash = await passwordService.hash(SEED_ADMIN_PASSWORD);
  const defaultPasswordHash = await passwordService.hash(SEED_DEFAULT_PASSWORD);
  const now = new Date();

  for (const item of DEFAULT_USERS) {
    const departmentId = departmentIds[item.department];
    if (!departmentId) {
      throw new Error(`Department "${item.department}" not found in seed map`);
    }

    const passwordHash = item.email === SEED_ADMIN_EMAIL ? adminPasswordHash : defaultPasswordHash;

    const user = await prisma.user.upsert({
      where: { email: item.email },
      update: {
        name: item.name,
        password: passwordHash,
        role: item.role,
        departmentId,
        isVerified: true,
        isActive: true,
      },
      create: {
        name: item.name,
        email: item.email,
        password: passwordHash,
        role: item.role,
        departmentId,
        isVerified: true,
        isActive: true,
        emailVerifiedAt: now,
      },
    });

    if (item.hodForDepartments?.length) {
      for (const deptName of item.hodForDepartments) {
        const targetDeptId = departmentIds[deptName];
        if (targetDeptId) {
          await prisma.department.update({
            where: { id: targetDeptId },
            data: { hodId: user.id },
          });
        }
      }
    }
  }
}
