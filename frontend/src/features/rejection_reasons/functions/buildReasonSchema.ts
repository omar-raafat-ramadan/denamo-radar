import { z } from 'zod';

import { reasonLabelMaxLength, reasonLabelMinLength, reasonTypes } from '../constants/reasonOptions';

export function buildReasonSchema() {
    return z.object({
        label: z
            .string()
            .trim()
            .min(reasonLabelMinLength, `Enter at least ${reasonLabelMinLength} characters.`)
            .max(reasonLabelMaxLength, `Keep it under ${reasonLabelMaxLength} characters.`),
        type: z.enum(reasonTypes, { error: 'This field is required.' }),
        isActive: z.boolean(),
    });
}

export type ReasonFormValues = z.infer<ReturnType<typeof buildReasonSchema>>;
