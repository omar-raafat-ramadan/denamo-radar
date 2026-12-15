import { Role } from '@prisma/client';

// ------------------------------------------------------------
// MARK: Permission Keys
// ------------------------------------------------------------
// Permission keys defined in code. The database `permissions` table is
// synced from this enum by the seed script; role grants are stored in the
// `role_permissions` table and managed at runtime.
export enum Permission {
  // Users & Roles
  USERS_READ = 'users:read',
  USERS_MANAGE = 'users:manage',
  ROLES_READ = 'roles:read',
  ROLES_MANAGE = 'roles:manage',

  // Departments
  DEPARTMENTS_READ = 'departments:read',
  DEPARTMENTS_MANAGE = 'departments:manage',

  // Master Data (Gear Modules, Reasons, Reference Options)
  MASTER_DATA_READ = 'master-data:read',
  MASTER_DATA_MANAGE = 'master-data:manage',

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

// ------------------------------------------------------------
// MARK: Role Metadata
// ------------------------------------------------------------
export interface RoleMetadata {
  role: Role;
  label: string;
  responsibility: string;
}

export const ROLE_METADATA: Record<Role, RoleMetadata> = {
  [Role.ADMIN]: {
    role: Role.ADMIN,
    label: 'Admin',
    responsibility: 'System Management',
  },
  [Role.REQUESTER]: {
    role: Role.REQUESTER,
    label: 'Requester',
    responsibility: 'Submit and track requests',
  },
  [Role.DEPARTMENT_HOD]: {
    role: Role.DEPARTMENT_HOD,
    label: 'Department HOD',
    responsibility: 'Business Approval',
  },
  [Role.PRODUCT_OWNER]: {
    role: Role.PRODUCT_OWNER,
    label: 'Product Owner',
    responsibility: 'Product Triage',
  },
  [Role.ENGINEERING_MANAGER]: {
    role: Role.ENGINEERING_MANAGER,
    label: 'Engineering Manager',
    responsibility: 'Technical Assessment',
  },
  [Role.TECH_HOD]: {
    role: Role.TECH_HOD,
    label: 'Tech HOD',
    responsibility: 'Prioritization & Release Approval',
  },
  [Role.DEVELOPER]: {
    role: Role.DEVELOPER,
    label: 'Developer',
    responsibility: 'Implementation',
  },
  [Role.QA_ENGINEER]: {
    role: Role.QA_ENGINEER,
    label: 'QA Engineer',
    responsibility: 'Testing',
  },
  [Role.HOD_DELEGATE]: {
    role: Role.HOD_DELEGATE,
    label: 'HOD Delegate',
    responsibility: 'Business UAT',
  },
};

// ------------------------------------------------------------
// MARK: Default Role Permissions (Seed Data)
// ------------------------------------------------------------
// Initial grants. Used only by the seed script to populate `role_permissions`.
// At runtime, grants come from the database.
export const DEFAULT_ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: Object.values(Permission),
  [Role.REQUESTER]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_CREATE,
    Permission.REQUESTS_READ_OWN,
  ],
  [Role.DEPARTMENT_HOD]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_CREATE,
    Permission.REQUESTS_READ_OWN,
    Permission.REQUESTS_READ_DEPARTMENT,
    Permission.REQUESTS_APPROVE_BUSINESS,
  ],
  [Role.PRODUCT_OWNER]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_READ_ALL,
    Permission.REQUESTS_TRIAGE_PRODUCT,
  ],
  [Role.ENGINEERING_MANAGER]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_READ_ALL,
    Permission.REQUESTS_ASSESS_TECHNICAL,
  ],
  [Role.TECH_HOD]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_READ_ALL,
    Permission.REQUESTS_APPROVE_RELEASE,
  ],
  [Role.DEVELOPER]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_READ_ALL,
    Permission.REQUESTS_IMPLEMENT,
  ],
  [Role.QA_ENGINEER]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_READ_ALL,
    Permission.REQUESTS_TEST,
  ],
  [Role.HOD_DELEGATE]: [
    Permission.DEPARTMENTS_READ,
    Permission.MASTER_DATA_READ,
    Permission.REQUESTS_READ_DEPARTMENT,
    Permission.REQUESTS_UAT,
  ],
};

// The ADMIN role always holds every permission so it cannot lock itself out.
export const LOCKED_ROLES: readonly Role[] = [Role.ADMIN];
