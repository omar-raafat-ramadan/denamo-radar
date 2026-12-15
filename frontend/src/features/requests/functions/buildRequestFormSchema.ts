import { z } from 'zod';

import type { FileUploadRules } from '@/components/ui/FileDropzone';
import { getFileError } from '@/components/ui/FileDropzone';

import {
    affectedDepartmentOptions,
    affectedUsersOptions,
    deviceBrowserOptions,
    evidenceUploadRules,
    issueFrequencyOptions,
    supportingMaterialUploadRules,
    titleLength,
    workaroundOptions,
} from '../constants/requestFormOptions';
import { businessImpactOptions, gearModuleOptions, requestTypeOptions } from '../constants/requestOptions';
import type { BusinessImpact, GearModule, RequestType } from '../types/Request';

export const requiredMessage = 'This field is required.';

type BuildRequestFormSchemaOptions = {
    /** Files already stored on the request (edit mode) count towards the min/max file rules. */
    existingEvidenceCount?: number;
    existingSupportingCount?: number;
};

function enumValues<T extends string>(values: readonly T[]): [T, ...T[]] {
    return values as [T, ...T[]];
}

function validateFiles(
    files: File[],
    existingCount: number,
    rules: FileUploadRules,
    path: string,
    context: z.RefinementCtx,
    emptyMessage: string
): void {
    const total = files.length + existingCount;
    if (total < rules.minFiles) context.addIssue({ code: 'custom', path: [path], message: emptyMessage });
    if (total > rules.maxFiles) context.addIssue({ code: 'custom', path: [path], message: `You can attach up to ${rules.maxFiles} files.` });
    const fileError = files.map((file) => getFileError(file, rules)).find(Boolean);
    if (fileError) context.addIssue({ code: 'custom', path: [path], message: fileError });
}

export function buildRequestFormSchema({ existingEvidenceCount = 0, existingSupportingCount = 0 }: BuildRequestFormSchemaOptions = {}) {
    const optionalText = z.string().trim().max(5000);

    return (
        z
            .object({
                requestType: z.enum(enumValues(Object.keys(requestTypeOptions) as RequestType[]), { error: requiredMessage }),
                gearModule: z.enum(enumValues(Object.keys(gearModuleOptions) as GearModule[]), { error: requiredMessage }),
                otherModule: z.string().trim().max(80, 'Keep it under 80 characters.'),
                title: z
                    .string()
                    .trim()
                    .min(1, requiredMessage)
                    .min(titleLength.min, `Title must be at least ${titleLength.min} characters.`)
                    .max(titleLength.max, `Title must be ${titleLength.max} characters or fewer.`),
                businessImpact: z.enum(enumValues(Object.keys(businessImpactOptions) as BusinessImpact[]), { error: requiredMessage }),
                relatedRecordId: z.string().trim().max(50, 'Keep it under 50 characters.'),

                affectedScreen: optionalText,
                stepsToReproduce: optionalText,
                actualResult: optionalText,
                expectedResult: optionalText,
                issueFrequency: z.enum(enumValues(issueFrequencyOptions.map((option) => option.value))).optional(),
                affectedUsers: z.enum(enumValues(affectedUsersOptions.map((option) => option.value))).optional(),
                workaroundAvailable: z.enum(enumValues(workaroundOptions.map((option) => option.value))).optional(),
                workaroundDescription: optionalText,
                deviceBrowser: z.enum(enumValues(deviceBrowserOptions.map((option) => option.value))).optional(),
                evidence: z.array(z.instanceof(File)),
                additionalNotes: optionalText,

                currentProcess: optionalText,
                requestedFunctionality: optionalText,
                expectedBusinessOutcome: optionalText,
                affectedDepartments: z.array(z.enum(enumValues(affectedDepartmentOptions.map((option) => option.id)))),
                preferredDeliveryDate: z.date().nullish(),
                businessDeadlineReason: optionalText,
                supportingMaterial: z.array(z.instanceof(File)),
                additionalDetails: optionalText,
            })
            // `when` keeps conditional rules running while base fields are still invalid, so all errors show on first submit.
            .superRefine(
                (data, context) => {
                    function requireField(path: keyof typeof data): void {
                        const value = data[path];
                        if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
                            context.addIssue({ code: 'custom', path: [path], message: requiredMessage });
                        }
                    }

                    if (data.gearModule === 'other') requireField('otherModule');

                    if (data.requestType === 'defect') {
                        requireField('affectedScreen');
                        requireField('stepsToReproduce');
                        requireField('actualResult');
                        requireField('expectedResult');
                        requireField('issueFrequency');
                        requireField('affectedUsers');
                        requireField('deviceBrowser');
                        validateFiles(
                            data.evidence,
                            existingEvidenceCount,
                            evidenceUploadRules,
                            'evidence',
                            context,
                            'Add at least one screenshot or video.'
                        );
                    }

                    if (data.requestType === 'enhancement') {
                        requireField('currentProcess');
                        requireField('requestedFunctionality');
                        requireField('expectedBusinessOutcome');
                        if (data.affectedDepartments.length === 0) {
                            context.addIssue({ code: 'custom', path: ['affectedDepartments'], message: requiredMessage });
                        }
                        validateFiles(data.supportingMaterial, existingSupportingCount, supportingMaterialUploadRules, 'supportingMaterial', context, '');
                    }
                },
                { when: () => true }
            )
    );
}
