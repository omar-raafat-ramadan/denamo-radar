import { z } from 'zod';

import type { FileUploadRules } from '@/components/ui/FileDropzone';
import { getFileError } from '@/components/ui/FileDropzone';
import type { GearModuleItem } from '@/features/master-data/types/MasterData';

import { evidenceUploadRules, supportingMaterialUploadRules, titleLength } from '../constants/requestFormOptions';
import type { AffectedDepartmentOption, BusinessImpact, RequestType } from '../types/Request';

export const requiredMessage = 'This field is required.';

type BuildRequestFormSchemaOptions = {
    existingAttachmentCount?: number;
    gearModules?: GearModuleItem[];
};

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

const REQUEST_TYPES: [RequestType, ...RequestType[]] = ['DEFECT', 'FEATURE'];
const BUSINESS_IMPACTS: [BusinessImpact, ...BusinessImpact[]] = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
const AFFECTED_DEPARTMENTS: [AffectedDepartmentOption, ...AffectedDepartmentOption[]] = [
    'OPERATIONS',
    'COMMERCIAL',
    'LOGISTICS',
    'FINANCE',
    'OTHER',
];

export function buildRequestFormSchema({ existingAttachmentCount = 0, gearModules = [] }: BuildRequestFormSchemaOptions = {}) {
    const optionalText = z.string().trim().max(4000);

    return z
        .object({
            requestType: z.enum(REQUEST_TYPES, { error: requiredMessage }),
            gearModuleId: z.string().min(1, requiredMessage),
            gearModuleOther: z.string().trim().max(150, 'Keep it under 150 characters.'),
            title: z
                .string()
                .trim()
                .min(1, requiredMessage)
                .min(titleLength.min, `Title must be at least ${titleLength.min} characters.`)
                .max(titleLength.max, `Title must be ${titleLength.max} characters or fewer.`),
            businessImpact: z.enum(BUSINESS_IMPACTS, { error: requiredMessage }),
            relatedRecordId: z.string().trim().max(100, 'Keep it under 100 characters.'),
            additionalNotes: optionalText,

            affectedScreen: z.string().trim().max(250),
            stepsToReproduce: optionalText,
            actualResult: z.string().trim().max(2000),
            expectedResult: z.string().trim().max(2000),
            issueFrequency: z.string().trim().max(100),
            whoIsAffected: z.string().trim().max(250),
            deviceBrowser: z.string().trim().max(250),
            workaroundAvailable: z.enum(['yes', 'no', 'not_sure']).optional(),
            workaroundDescription: z.string().trim().max(2000),
            evidence: z.array(z.instanceof(File)),

            currentProcessPainPoint: optionalText,
            requestedFunctionality: optionalText,
            expectedBusinessOutcome: optionalText,
            affectedDepartments: z.array(z.enum(AFFECTED_DEPARTMENTS)),
            affectedDepartmentsOther: z.string().trim().max(200),
            preferredDeliveryDate: z.date().nullish(),
            businessDeadlineReason: z.string().trim().max(1000),
            supportingMaterial: z.array(z.instanceof(File)),
        })
        .superRefine((data, context) => {
            function requireField(path: keyof typeof data): void {
                const value = data[path];
                if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
                    context.addIssue({ code: 'custom', path: [path], message: requiredMessage });
                }
            }

            const selectedModule = gearModules.find((m) => m.id === data.gearModuleId);
            if (selectedModule?.isOther) {
                requireField('gearModuleOther');
            }

            if (data.requestType === 'DEFECT') {
                requireField('affectedScreen');
                requireField('stepsToReproduce');
                requireField('actualResult');
                requireField('expectedResult');
                requireField('issueFrequency');
                requireField('whoIsAffected');
                requireField('deviceBrowser');
                if (data.workaroundAvailable === 'yes') {
                    requireField('workaroundDescription');
                }
                validateFiles(
                    data.evidence,
                    existingAttachmentCount,
                    evidenceUploadRules,
                    'evidence',
                    context,
                    'Add at least one screenshot or video.'
                );
            }

            if (data.requestType === 'FEATURE') {
                requireField('currentProcessPainPoint');
                requireField('requestedFunctionality');
                requireField('expectedBusinessOutcome');
                if (data.affectedDepartments.length === 0) {
                    context.addIssue({ code: 'custom', path: ['affectedDepartments'], message: requiredMessage });
                }
                validateFiles(data.supportingMaterial, existingAttachmentCount, supportingMaterialUploadRules, 'supportingMaterial', context, '');
            }
        });
}
