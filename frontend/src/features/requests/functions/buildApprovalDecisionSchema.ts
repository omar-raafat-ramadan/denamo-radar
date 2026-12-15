import { z } from 'zod';

export const approvalCommentMaxLength = 2000;

export function buildApprovalDecisionSchema() {
    return z
        .object({
            decision: z.enum(['approved', 'rejected']),
            reasonId: z.string().optional(),
            comments: z.string().trim().max(approvalCommentMaxLength, `Keep comments under ${approvalCommentMaxLength} characters.`),
        })
        .superRefine((data, context) => {
            if (data.decision === 'rejected' && !data.reasonId) {
                context.addIssue({
                    code: 'custom',
                    path: ['reasonId'],
                    message: 'Please select a rejection reason.',
                });
            }
        });
}

export type ApprovalDecisionFormValues = z.infer<ReturnType<typeof buildApprovalDecisionSchema>>;
