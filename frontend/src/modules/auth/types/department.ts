export type DepartmentHod = {
    id: string;
    email: string;
    name?: string | null;
};

export type Department = {
    id: string;
    name: string;
    hod: DepartmentHod | null;
    code?: string;
    hodId?: string | null;
    isActive?: boolean;
};
