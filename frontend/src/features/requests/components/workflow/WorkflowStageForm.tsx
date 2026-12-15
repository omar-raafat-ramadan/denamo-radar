'use client';

import type { JSX } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, CircleCheck, CircleX, Info, Loader2Icon } from 'lucide-react';
import type { Resolver } from 'react-hook-form';
import { useForm, useWatch } from 'react-hook-form';

import Form from '@/components/forms/Form';
import { Button } from '@/components/ui/Button';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';
import { RequestStatusBadge } from '@/features/requests/components/RequestBadges';
import type { Request } from '@/features/requests/types/Request';
import type { RequestDetails } from '@/features/requests/types/RequestDetails';

import { buildWorkflowDefaultValues } from '../../functions/buildWorkflowDefaultValues';
import { buildWorkflowSchema } from '../../functions/buildWorkflowSchema';
import { isFieldVisible, pickVisibleValues } from '../../functions/validateWorkflowValues';
import useSubmitWorkflowStage from '../../hooks/useSubmitWorkflowStage';
import type { WorkflowContext, WorkflowField, WorkflowStage, WorkflowValues } from '../../types/WorkflowStage';

import WorkflowFieldControl from './WorkflowFieldControl';

const halfWidthKinds: WorkflowField['kind'][] = ['select', 'combobox', 'text', 'number', 'date', 'readonly'];

/** Short inputs sit side by side; long or rich fields take the full row. */
function isHalfWidth(field: WorkflowField): boolean {
    if (field.width) return field.width === 'half';
    if (field.kind === 'radio') return field.variant === 'pill';
    return halfWidthKinds.includes(field.kind);
}

type WorkflowStageFormProps = {
    stage: WorkflowStage;
    request: Request;
    details: RequestDetails | null;
    onCancel: () => void;
    onDone: () => void;
};

export default function WorkflowStageForm({ stage, request, details, onCancel, onDone }: WorkflowStageFormProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const context: WorkflowContext = { request, details, data: details?.workflowData ?? {} };
    const { submit, isPending } = useSubmitWorkflowStage(request.id, stage);
    const form = useForm<WorkflowValues>({
        // react-hook-form reads the latest resolver on every render, so the schema always sees the current context.
        resolver: zodResolver(buildWorkflowSchema(stage, context)) as Resolver<WorkflowValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: buildWorkflowDefaultValues(stage, context),
    });
    const values = useWatch({ control: form.control }) as WorkflowValues;
    const visibleFields = stage.fields.filter((field) => isFieldVisible(field, values, context));
    const outcome = stage.resolve(pickVisibleValues(stage, values, context), context);
    const changesStatus = outcome !== null && outcome.status !== request.status;
    const SubmitIcon = outcome?.tone === 'danger' ? CircleX : outcome?.tone === 'success' ? CircleCheck : ArrowRight;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handleSubmit(): void {
        submit({ stageId: stage.id, values: pickVisibleValues(stage, form.getValues(), context) }, onDone);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Form<WorkflowValues> form={form} onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-5">
                <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
                    {visibleFields.map((field) => (
                        <div key={field.name} className={cn('min-w-0', !isHalfWidth(field) && 'sm:col-span-2')}>
                            <WorkflowFieldControl field={field} form={form} context={context} values={values} disabled={isPending} />
                        </div>
                    ))}
                </div>

                {(changesStatus || outcome?.hint) && (
                    <div className="flex flex-col gap-2 rounded-lg bg-muted/60 px-3 py-2.5 text-xs text-muted-foreground">
                        {changesStatus && (
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="font-medium">Status change</span>
                                <RequestStatusBadge status={request.status} />
                                <ArrowRight className="size-3.5 shrink-0" aria-label="becomes" />
                                <RequestStatusBadge status={outcome.status} />
                            </div>
                        )}
                        {outcome?.hint && (
                            <p className="flex items-center gap-2">
                                <Info className="size-3.5 shrink-0" aria-hidden />
                                {outcome.hint}
                            </p>
                        )}
                    </div>
                )}
            </div>

            <div className="flex flex-col-reverse gap-2 border-t bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant={outcome?.tone === 'danger' ? 'destructive' : 'default'}
                    disabled={isPending}
                    className={cn('sm:min-w-48', outcome?.tone === 'success' && 'bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600')}
                >
                    {isPending ? <Loader2Icon className="size-4 animate-spin" /> : <SubmitIcon className="size-4" />}
                    {outcome?.label ?? stage.idleLabel}
                </Button>
            </div>
        </Form>
    );
}
