import { PrismaClient, Role } from '@prisma/client';
import { PasswordService } from '../auth/services/password.service.js';

export const SEED_DEFAULT_PASSWORD = 'Password@123';

interface SeedUserInput {
  name: string;
  email: string;
  role: Role;
  department: string;
  hodForDepartments?: string[];
}

const DEFAULT_USERS: SeedUserInput[] = [
  {
    name: 'System Admin',
    email: 'admin@yourparts.com',
    role: Role.ADMIN,
    department: 'Engineering',
  },
  {
    name: 'Tech HOD',
    email: 'tech.hod@yourparts.com',
    role: Role.TECH_HOD,
    department: 'Engineering',
    hodForDepartments: ['Engineering', 'Product'],
  },
  {
    name: 'Operations HOD',
    email: 'ops.hod@yourparts.com',
    role: Role.DEPARTMENT_HOD,
    department: 'Operations',
    hodForDepartments: ['Operations', 'Supply Chain'],
  },
  {
    name: 'Finance HOD',
    email: 'finance.hod@yourparts.com',
    role: Role.DEPARTMENT_HOD,
    department: 'Finance',
    hodForDepartments: ['Finance', 'Human Resources'],
  },
  {
    name: 'Product Owner',
    email: 'po@yourparts.com',
    role: Role.PRODUCT_OWNER,
    department: 'Product',
  },
  {
    name: 'Engineering Manager',
    email: 'em@yourparts.com',
    role: Role.ENGINEERING_MANAGER,
    department: 'Engineering',
  },
  {
    name: 'Senior Developer',
    email: 'dev@yourparts.com',
    role: Role.DEVELOPER,
    department: 'Engineering',
  },
  {
    name: 'QA Engineer',
    email: 'qa@yourparts.com',
    role: Role.QA_ENGINEER,
    department: 'Engineering',
  },
  {
    name: 'HOD Delegate',
    email: 'delegate@yourparts.com',
    role: Role.HOD_DELEGATE,
    department: 'Operations',
  },
  {
    name: 'Employee Requester',
    email: 'requester@yourparts.com',
    role: Role.REQUESTER,
    department: 'Operations',
  },
];

export async function seedUsersAndHods(
  prisma: PrismaClient,
  departmentIds: Record<string, string>,
): Promise<void> {
  const passwordService = new PasswordService();
  const passwordHash = await passwordService.hash(SEED_DEFAULT_PASSWORD);
  const now = new Date();

  for (const item of DEFAULT_USERS) {
    const departmentId = departmentIds[item.department];
    if (!departmentId) {
      throw new Error(`Department "${item.department}" not found in seed map`);
    }

    const user = await prisma.user.upsert({
      where: { email: item.email },
      update: {
        name: item.name,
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
