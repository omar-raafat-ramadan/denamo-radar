export type BusinessImpact = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type TechnicalSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type AffectedDepartmentOption = 'OPERATIONS' | 'COMMERCIAL' | 'LOGISTICS' | 'FINANCE' | 'OTHER';
export type ReasonType = 'HOD_REJECTION' | 'FEATURE_DECLINE' | 'DEFECT_DECLINE';

export type GearModuleItem = {
    id: string;
    name: string;
    isOther: boolean;
    isActive: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
};

export type ReasonItem = {
    id: string;
    label: string;
    type: ReasonType;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
};

export type MasterDataOption<T extends string = string> = {
    value: T;
    label: string;
    sortOrder: number;
};

export type BusinessImpactsResponse = {
    businessImpacts: MasterDataOption<BusinessImpact>[];
    technicalSeverities: MasterDataOption<TechnicalSeverity>[];
};

export type AffectedDepartmentMetadata = {
    value: AffectedDepartmentOption;
    label: string;
    isOther: boolean;
    mappedDepartments: string[];
    sortOrder: number;
};

export type ReasonTypeMetadata = {
    value: ReasonType;
    label: string;
    owner: string;
};

export type CreateGearModuleBody = {
    name: string;
    isOther?: boolean;
    sortOrder?: number;
};

export type UpdateGearModuleBody = {
    name?: string;
    isOther?: boolean;
    isActive?: boolean;
    sortOrder?: number;
};

export type CreateReasonBody = {
    label: string;
    type: ReasonType;
};

export type UpdateReasonBody = {
    label?: string;
    type?: ReasonType;
    isActive?: boolean;
};
