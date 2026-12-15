import { z } from 'zod';

import type { WorkflowContext, WorkflowStage } from '../types/WorkflowStage';

import { validateWorkflowValues } from './validateWorkflowValues';

/** The fields differ per stage, so the schema validates the whole record and reports errors per field name. */
export function buildWorkflowSchema(stage: WorkflowStage, context: WorkflowContext) {
    return z.record(z.string(), z.unknown()).superRefine(
        (values, zodContext) => {
            for (const [name, message] of Object.entries(validateWorkflowValues(stage, values, context))) {
                zodContext.addIssue({ code: 'custom', path: [name], message });
            }
        },
        { when: () => true }
    );
}
