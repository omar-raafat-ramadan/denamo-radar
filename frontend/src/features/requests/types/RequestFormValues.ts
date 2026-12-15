import type { AffectedDepartmentOption, BusinessImpact, RequestType } from './Request';

export type WorkaroundChoice = 'yes' | 'no' | 'not_sure';

export type RequestFormValues = {
    // Common fields
    requestType: RequestType;
    gearModuleId: string;
    gearModuleOther: string;
    title: string;
    businessImpact: BusinessImpact;
    relatedRecordId: string;
    additionalNotes: string;

    // Defect fields
    affectedScreen: string;
    stepsToReproduce: string;
    actualResult: string;
    expectedResult: string;
    issueFrequency: string;
    whoIsAffected: string;
    deviceBrowser: string;
    workaroundAvailable?: WorkaroundChoice;
    workaroundDescription: string;
    evidence: File[];

    // Feature fields
    currentProcessPainPoint: string;
    requestedFunctionality: string;
    expectedBusinessOutcome: string;
    affectedDepartments: AffectedDepartmentOption[];
    affectedDepartmentsOther: string;
    preferredDeliveryDate?: Date | null;
    businessDeadlineReason: string;
    supportingMaterial: File[];
};
