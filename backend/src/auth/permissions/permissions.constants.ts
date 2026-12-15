import { Role } from '@prisma/client';

export enum Permission {
  // Users & Roles
  USERS_READ = 'users:read',
  USERS_MANAGE = 'users:manage',
  ROLES_READ = 'roles:read',
  ROLES_MANAGE = 'roles:manage',

  // Departments
  DEPARTMENTS_READ = 'departments:read',
  DEPARTMENTS_MANAGE = 'departments:manage',

  // Requests (RBAC scoping for US-008)
  REQUESTS_CREATE = 'requests:create',
  REQUESTS_READ_OWN = 'requests:read:own',
  REQUESTS_READ_DEPARTMENT = 'requests:read:department',
  REQUESTS_READ_ALL = 'requests:read:all',
  REQUESTS_APPROVE_BUSINESS = 'requests:approve:business',
  REQUESTS_TRIAGE_PRODUCT = 'requests:triage:product',
  REQUESTS_ASSESS_TECHNICAL = 'requests:assess:technical',
  REQUESTS_APPROVE_RELEASE = 'requests:approve:release',
  REQUESTS_IMPLEMENT = 'requests:implement',
  REQUESTS_TEST = 'requests:test',
  REQUESTS_UAT = 'requests:uat',
}

export interface RoleDefinition {
  role: Role;
  label: string;
  responsibility: string;
  permissions: Permission[];
}

export const ROLE_DEFINITIONS: Record<Role, RoleDefinition> = {
  [Role.ADMIN]: {
    role: Role.ADMIN,
    label: 'Admin',
    responsibility: 'System Management',
    permissions: Object.values(Permission),
  },
  [Role.REQUESTER]: {
    role: Role.REQUESTER,
    label: 'Requester',
    responsibility: 'Submit and track requests',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_CREATE,
      Permission.REQUESTS_READ_OWN,
    ],
  },
  [Role.DEPARTMENT_HOD]: {
    role: Role.DEPARTMENT_HOD,
    label: 'Department HOD',
    responsibility: 'Business Approval',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_CREATE,
      Permission.REQUESTS_READ_OWN,
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_APPROVE_BUSINESS,
    ],
  },
  [Role.PRODUCT_OWNER]: {
    role: Role.PRODUCT_OWNER,
    label: 'Product Owner',
    responsibility: 'Product Triage',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_TRIAGE_PRODUCT,
    ],
  },
  [Role.ENGINEERING_MANAGER]: {
    role: Role.ENGINEERING_MANAGER,
    label: 'Engineering Manager',
    responsibility: 'Technical Assessment',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_ASSESS_TECHNICAL,
    ],
  },
  [Role.TECH_HOD]: {
    role: Role.TECH_HOD,
    label: 'Tech HOD',
    responsibility: 'Prioritization & Release Approval',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_APPROVE_RELEASE,
    ],
  },
  [Role.DEVELOPER]: {
    role: Role.DEVELOPER,
    label: 'Developer',
    responsibility: 'Implementation',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_IMPLEMENT,
    ],
  },
  [Role.QA_ENGINEER]: {
    role: Role.QA_ENGINEER,
    label: 'QA Engineer',
    responsibility: 'Testing',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_READ_ALL,
      Permission.REQUESTS_TEST,
    ],
  },
  [Role.HOD_DELEGATE]: {
    role: Role.HOD_DELEGATE,
    label: 'HOD Delegate',
    responsibility: 'Business UAT',
    permissions: [
      Permission.DEPARTMENTS_READ,
      Permission.REQUESTS_READ_DEPARTMENT,
      Permission.REQUESTS_UAT,
    ],
  },
};

export function getPermissionsForRole(role: Role): Permission[] {
  return ROLE_DEFINITIONS[role]?.permissions ?? [];
}
