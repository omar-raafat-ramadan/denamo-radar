export type Department = {
    id: string;
    name: string;
    /** User that approves this department's requests. `null` until one is assigned. */
    hodId: string | null;
    updatedAt: string;
};

/** A department together with its HOD and how many users belong to it. */
export type DepartmentListItem = Department & {
    hod: { id: string; name: string } | null;
    memberCount: number;
};

export type DepartmentMember = {
    id: string;
    name: string | null;
    email: string;
    role: string;
    isActive: boolean;
    isVerified: boolean;
    createdAt: string;
};

export type DepartmentDetails = DepartmentListItem & {
    createdAt: string;
    hod: { id: string; name: string; email: string; role: string } | null;
    requestCount: number;
    members: DepartmentMember[];
};

export type DepartmentRequestBody = {
    name: string;
    hodId: string | null;
};
