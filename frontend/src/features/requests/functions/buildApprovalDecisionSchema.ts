import { z } from 'zod';

import { requiredMessage } from './buildRequestFormSchema';

export const approvalCommentMaxLength = 1000;

export function buildApprovalDecisionSchema() {
    return z
        .object({
            decision: z.enum(['approved', 'rejected'], { error: requiredMessage }),
            reasonId: z.string().optional(),
            comments: z.string().trim().max(approvalCommentMaxLength, `Keep it under ${approvalCommentMaxLength} characters.`),
        })
        .superRefine(
            (data, context) => {
                if (data.decision === 'rejected' && !data.reasonId) {
                    context.addIssue({ code: 'custom', path: ['reasonId'], message: requiredMessage });
                }
            },
            { when: () => true }
        );
}

export type ApprovalDecisionFormValues = z.infer<ReturnType<typeof buildApprovalDecisionSchema>>;
