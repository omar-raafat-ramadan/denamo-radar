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

export type DepartmentRequestBody = {
    name: string;
    hodId: string | null;
};
