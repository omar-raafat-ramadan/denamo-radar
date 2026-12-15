import type { CreateRequestRequestBody, UpdateRequestRequestBody } from '../types/CreateRequestRequestBody';
import type { RequestFormValues } from '../types/RequestFormValues';

function trimOrUndefined(value: string | undefined): string | undefined {
    const trimmed = value?.trim();
    return trimmed ? trimmed : undefined;
}

function trimOrNull(value: string | undefined): string | null {
    const trimmed = value?.trim();
    return trimmed ? trimmed : null;
}

export function buildCreateRequestBody(values: RequestFormValues, submit = false): CreateRequestRequestBody {
    const base: CreateRequestRequestBody = {
        type: values.requestType,
        submit,
        ...(values.gearModuleId ? { gearModuleId: values.gearModuleId } : {}),
        ...(trimOrUndefined(values.gearModuleOther) ? { gearModuleOther: trimOrUndefined(values.gearModuleOther) } : {}),
        ...(trimOrUndefined(values.title) ? { title: trimOrUndefined(values.title) } : {}),
        ...(values.businessImpact ? { businessImpact: values.businessImpact } : {}),
        ...(trimOrUndefined(values.relatedRecordId) ? { relatedRecordId: trimOrUndefined(values.relatedRecordId) } : {}),
        ...(trimOrUndefined(values.additionalNotes) ? { additionalNotes: trimOrUndefined(values.additionalNotes) } : {}),
    };

    if (values.requestType === 'DEFECT') {
        return {
            ...base,
            ...(trimOrUndefined(values.affectedScreen) ? { affectedScreen: trimOrUndefined(values.affectedScreen) } : {}),
            ...(trimOrUndefined(values.stepsToReproduce) ? { stepsToReproduce: trimOrUndefined(values.stepsToReproduce) } : {}),
            ...(trimOrUndefined(values.actualResult) ? { actualResult: trimOrUndefined(values.actualResult) } : {}),
            ...(trimOrUndefined(values.expectedResult) ? { expectedResult: trimOrUndefined(values.expectedResult) } : {}),
            ...(trimOrUndefined(values.issueFrequency) ? { issueFrequency: trimOrUndefined(values.issueFrequency) } : {}),
            ...(trimOrUndefined(values.whoIsAffected) ? { whoIsAffected: trimOrUndefined(values.whoIsAffected) } : {}),
            ...(trimOrUndefined(values.deviceBrowser) ? { deviceBrowser: trimOrUndefined(values.deviceBrowser) } : {}),
            ...(values.workaroundAvailable && values.workaroundAvailable !== 'not_sure'
                ? { workaroundAvailable: values.workaroundAvailable === 'yes' }
                : {}),
            ...(values.workaroundAvailable === 'yes' && trimOrUndefined(values.workaroundDescription)
                ? { workaroundDescription: trimOrUndefined(values.workaroundDescription) }
                : {}),
        };
    }

    return {
        ...base,
        ...(trimOrUndefined(values.currentProcessPainPoint)
            ? { currentProcessPainPoint: trimOrUndefined(values.currentProcessPainPoint) }
            : {}),
        ...(trimOrUndefined(values.requestedFunctionality)
            ? { requestedFunctionality: trimOrUndefined(values.requestedFunctionality) }
            : {}),
        ...(trimOrUndefined(values.expectedBusinessOutcome)
            ? { expectedBusinessOutcome: trimOrUndefined(values.expectedBusinessOutcome) }
            : {}),
        ...(values.affectedDepartments.length > 0 ? { affectedDepartments: values.affectedDepartments } : {}),
        ...(trimOrUndefined(values.affectedDepartmentsOther)
            ? { affectedDepartmentsOther: trimOrUndefined(values.affectedDepartmentsOther) }
            : {}),
        ...(values.preferredDeliveryDate ? { preferredDeliveryDate: values.preferredDeliveryDate.toISOString() } : {}),
        ...(trimOrUndefined(values.businessDeadlineReason)
            ? { businessDeadlineReason: trimOrUndefined(values.businessDeadlineReason) }
            : {}),
    };
}

export function buildUpdateRequestBody(values: RequestFormValues): UpdateRequestRequestBody {
    const base: UpdateRequestRequestBody = {
        gearModuleId: values.gearModuleId || null,
        gearModuleOther: trimOrNull(values.gearModuleOther),
        title: trimOrNull(values.title),
        businessImpact: values.businessImpact ?? null,
        relatedRecordId: trimOrNull(values.relatedRecordId),
        additionalNotes: trimOrNull(values.additionalNotes),
    };

    if (values.requestType === 'DEFECT') {
        return {
            ...base,
            affectedScreen: trimOrNull(values.affectedScreen),
            stepsToReproduce: trimOrNull(values.stepsToReproduce),
            actualResult: trimOrNull(values.actualResult),
            expectedResult: trimOrNull(values.expectedResult),
            issueFrequency: trimOrNull(values.issueFrequency),
            whoIsAffected: trimOrNull(values.whoIsAffected),
            deviceBrowser: trimOrNull(values.deviceBrowser),
            workaroundAvailable:
                values.workaroundAvailable === 'yes'
                    ? true
                    : values.workaroundAvailable === 'no'
                      ? false
                      : null,
            workaroundDescription: values.workaroundAvailable === 'yes' ? trimOrNull(values.workaroundDescription) : null,
        };
    }

    return {
        ...base,
        currentProcessPainPoint: trimOrNull(values.currentProcessPainPoint),
        requestedFunctionality: trimOrNull(values.requestedFunctionality),
        expectedBusinessOutcome: trimOrNull(values.expectedBusinessOutcome),
        affectedDepartments: values.affectedDepartments,
        affectedDepartmentsOther: trimOrNull(values.affectedDepartmentsOther),
        preferredDeliveryDate: values.preferredDeliveryDate ? values.preferredDeliveryDate.toISOString() : null,
        businessDeadlineReason: trimOrNull(values.businessDeadlineReason),
    };
}
