import type { UpdateRequestRequestBody } from '../types/CreateRequestRequestBody';
import type { RequestFormValues } from '../types/RequestFormValues';

/** Keeps only the fields that belong to the selected request type. */
export function buildRequestRequestBody(values: RequestFormValues, isDraft: boolean): UpdateRequestRequestBody {
    const common = {
        isDraft,
        requestType: values.requestType,
        gearModule: values.gearModule,
        otherModule: values.gearModule === 'other' ? values.otherModule : undefined,
        title: values.title,
        businessImpact: values.businessImpact,
        relatedRecordId: values.relatedRecordId || undefined,
    };

    if (values.requestType === 'defect') {
        return {
            ...common,
            affectedScreen: values.affectedScreen,
            stepsToReproduce: values.stepsToReproduce,
            actualResult: values.actualResult,
            expectedResult: values.expectedResult,
            issueFrequency: values.issueFrequency,
            affectedUsers: values.affectedUsers,
            workaroundAvailable: values.workaroundAvailable,
            workaroundDescription: values.workaroundAvailable === 'yes' ? values.workaroundDescription : undefined,
            deviceBrowser: values.deviceBrowser,
            evidence: values.evidence,
            additionalNotes: values.additionalNotes,
        };
    }

    return {
        ...common,
        currentProcess: values.currentProcess,
        requestedFunctionality: values.requestedFunctionality,
        expectedBusinessOutcome: values.expectedBusinessOutcome,
        affectedDepartments: values.affectedDepartments,
        preferredDeliveryDate: values.preferredDeliveryDate,
        businessDeadlineReason: values.businessDeadlineReason,
        supportingMaterial: values.supportingMaterial,
        additionalDetails: values.additionalDetails,
    };
}
