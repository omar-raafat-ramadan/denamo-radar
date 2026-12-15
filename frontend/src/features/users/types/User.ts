export type UserRole =
    | 'admin'
    | 'requester'
    | 'department_hod'
    | 'product_owner'
    | 'engineering_manager'
    | 'tech_hod'
    | 'developer'
    | 'qa_engineer'
    | 'hod_delegate';

export type User = {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    departmentId: string;
    isActive: boolean;
};

export type UserDepartment = {
    id: string;
    name: string;
};

/** A user together with their department and the departments they are the HOD of. */
export type UserListItem = User & {
    department: UserDepartment;
    headOf: UserDepartment[];
};

export type UpdateUserRequestBody = {
    name: string;
    role: UserRole;
    departmentId: string;
    /** Departments this user is the HOD of. Every other department they headed loses its HOD. */
    hodDepartmentIds: string[];
};

export type UserStatusRequestBody = {
    isActive: boolean;
};
