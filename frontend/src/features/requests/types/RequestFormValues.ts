import type {
    affectedDepartmentOptions,
    affectedUsersOptions,
    deviceBrowserOptions,
    issueFrequencyOptions,
    workaroundOptions,
} from '../constants/requestFormOptions';
import type { BusinessImpact, GearModule, RequestType } from './Request';

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export type RequestFormValues = {
    // Common fields (US-02)
    requestType: RequestType;
    gearModule: GearModule;
    otherModule: string;
    title: string;
    businessImpact: BusinessImpact;
    relatedRecordId: string;

    // Defect fields (US-03)
    affectedScreen: string;
    stepsToReproduce: string;
    actualResult: string;
    expectedResult: string;
    issueFrequency?: OptionValue<typeof issueFrequencyOptions>;
    affectedUsers?: OptionValue<typeof affectedUsersOptions>;
    workaroundAvailable?: OptionValue<typeof workaroundOptions>;
    workaroundDescription: string;
    deviceBrowser?: OptionValue<typeof deviceBrowserOptions>;
    evidence: File[];
    additionalNotes: string;

    // Enhancement fields (US-04)
    currentProcess: string;
    requestedFunctionality: string;
    expectedBusinessOutcome: string;
    affectedDepartments: (typeof affectedDepartmentOptions)[number]['id'][];
    preferredDeliveryDate?: Date | null;
    businessDeadlineReason: string;
    supportingMaterial: File[];
    additionalDetails: string;
};
