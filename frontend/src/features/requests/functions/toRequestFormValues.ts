import { requestFormDefaultValues } from '../constants/requestFormDefaultValues';
import type { RequestDetails } from '../types/RequestDetails';
import type { RequestFormValues } from '../types/RequestFormValues';

export function toRequestFormValues(request: RequestDetails): RequestFormValues {
    return {
        ...requestFormDefaultValues,
        requestType: request.type,
        gearModuleId: request.gearModuleId ?? '',
        gearModuleOther: request.gearModuleOther ?? '',
        title: request.title ?? '',
        businessImpact: (request.businessImpact ?? undefined) as RequestFormValues['businessImpact'],
        relatedRecordId: request.relatedRecordId ?? '',
        additionalNotes: request.additionalNotes ?? '',
        affectedScreen: request.affectedScreen ?? '',
        stepsToReproduce: request.stepsToReproduce ?? '',
        actualResult: request.actualResult ?? '',
        expectedResult: request.expectedResult ?? '',
        issueFrequency: request.issueFrequency ?? '',
        whoIsAffected: request.whoIsAffected ?? '',
        deviceBrowser: request.deviceBrowser ?? '',
        workaroundAvailable:
            request.workaroundAvailable === true ? 'yes' : request.workaroundAvailable === false ? 'no' : undefined,
        workaroundDescription: request.workaroundDescription ?? '',
        currentProcessPainPoint: request.currentProcessPainPoint ?? '',
        requestedFunctionality: request.requestedFunctionality ?? '',
        expectedBusinessOutcome: request.expectedBusinessOutcome ?? '',
        affectedDepartments: request.affectedDepartments ?? [],
        affectedDepartmentsOther: request.affectedDepartmentsOther ?? '',
        preferredDeliveryDate: request.preferredDeliveryDate ? new Date(request.preferredDeliveryDate) : null,
        businessDeadlineReason: request.businessDeadlineReason ?? '',
    };
}
