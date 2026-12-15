import type { WorkflowContext, WorkflowStage, WorkflowValues } from '../types/WorkflowStage';

export function buildWorkflowDefaultValues(stage: WorkflowStage, context: WorkflowContext): WorkflowValues {
    const values: WorkflowValues = {};

    for (const field of stage.fields) {
        switch (field.kind) {
            case 'text':
            case 'textarea':
                values[field.name] = '';
                break;
            case 'checklist':
            case 'file':
                values[field.name] = [];
                break;
            case 'list':
                values[field.name] = [''];
                break;
            case 'checkbox':
                values[field.name] = false;
                break;
            case 'radio':
                values[field.name] = field.defaultValue;
                break;
            default:
                break;
        }
    }

    return { ...values, ...stage.defaults?.(context) };
}
