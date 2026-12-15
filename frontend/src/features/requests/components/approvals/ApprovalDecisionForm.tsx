'use client';

import type { JSX } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Check, CircleCheck, CircleX, Loader2Icon, MessageSquareWarning } from 'lucide-react';
import type { Resolver } from 'react-hook-form';
import { Controller, useForm, useWatch } from 'react-hook-form';

import Form from '@/components/forms/Form';
import TextArea from '@/components/forms/TextArea';
import { Button } from '@/components/ui/Button';
import { Field, FieldError, FieldLabel } from '@/components/ui/Field';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';
import useFetchReasons from '@/features/rejection_reasons/hooks/useFetchReasons';

import type { ApprovalDecisionFormValues } from '../../functions/buildApprovalDecisionSchema';
import { approvalCommentMaxLength, buildApprovalDecisionSchema } from '../../functions/buildApprovalDecisionSchema';
import useDecideRequest from '../../hooks/useDecideRequest';
import type { Request, RequestStatus } from '../../types/Request';
import type { RequestDecisionRequestBody } from '../../types/RequestDecisionRequestBody';
import { RequestStatusBadge } from '../RequestBadges';

type Decision = RequestDecisionRequestBody['decision'];

const decisionOptions: Record<
    Decision,
    {
        label: string;
        description: string;
        icon: LucideIcon;
        nextStatus: RequestStatus;
        iconClassName: string;
        selectedIconClassName: string;
        selectedClassName: string;
        checkClassName: string;
    }
> = {
    approved: {
        label: 'Approve',
        description: 'Send it to Tech review',
        icon: CircleCheck,
        nextStatus: 'pending_tech_review',
        iconClassName: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        selectedIconClassName: 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30',
        selectedClassName: 'border-emerald-400 bg-linear-to-br from-emerald-50 to-background shadow-sm ring-4 ring-emerald-500/10 dark:from-emerald-500/10',
        checkClassName: 'border-emerald-500 bg-emerald-500 text-white',
    },
    rejected: {
        label: 'Reject',
        description: 'Return it to the requester',
        icon: CircleX,
        nextStatus: 'hod_rejected',
        iconClassName: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
        selectedIconClassName: 'bg-rose-500 text-white shadow-sm shadow-rose-500/30',
        selectedClassName: 'border-rose-400 bg-linear-to-br from-rose-50 to-background shadow-sm ring-4 ring-rose-500/10 dark:from-rose-500/10',
        checkClassName: 'border-rose-500 bg-rose-500 text-white',
    },
};

type ApprovalDecisionFormProps = {
    request: Request;
    initialDecision?: Decision;
    onCancel: () => void;
    onDone: () => void;
};

const schema = buildApprovalDecisionSchema();

export default function ApprovalDecisionForm({ request, initialDecision = 'approved', onCancel, onDone }: ApprovalDecisionFormProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { decide, isPending } = useDecideRequest(request.id);
    const { reasons } = useFetchReasons();
    const hodRejectionReasons = reasons.filter((reason) => reason.type === 'hod_rejection' && reason.isActive);
    const form = useForm<ApprovalDecisionFormValues>({
        resolver: zodResolver(schema) as Resolver<ApprovalDecisionFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: { decision: initialDecision, reasonId: undefined, comments: '' },
    });
    const decision = useWatch({ control: form.control, name: 'decision' });
    const comments = useWatch({ control: form.control, name: 'comments' }) ?? '';
    const isRejecting = decision === 'rejected';
    const selected = decisionOptions[decision];

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function submit(): void {
        const values = form.getValues();
        decide(
            {
                decision: values.decision,
                reasonId: values.decision === 'rejected' ? values.reasonId : undefined,
                comment: values.comments.trim() || undefined,
            },
            onDone
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Form<ApprovalDecisionFormValues> form={form} onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-5">
                <Controller
                    name="decision"
                    control={form.control}
                    render={({ field }) => (
                        <Field>
                            <FieldLabel id="decision-label">
                                <span>
                                    Decision<span className="ml-1 text-destructive">*</span>
                                </span>
                            </FieldLabel>
                            <div role="radiogroup" aria-labelledby="decision-label" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {(Object.keys(decisionOptions) as Decision[]).map((value) => {
                                    const option = decisionOptions[value];
                                    const isSelected = field.value === value;
                                    const Icon = option.icon;

                                    return (
                                        <button
                                            key={value}
                                            type="button"
                                            role="radio"
                                            aria-checked={isSelected}
                                            disabled={isPending}
                                            onClick={() => field.onChange(value)}
                                            onBlur={field.onBlur}
                                            className={cn(
                                                'relative flex items-center gap-3 rounded-xl border bg-background p-3.5 text-start transition-all outline-none',
                                                'hover:border-foreground/20 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed',
                                                isSelected && option.selectedClassName
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    'flex size-10 shrink-0 items-center justify-center rounded-lg transition-all',
                                                    isSelected ? option.selectedIconClassName : option.iconClassName
                                                )}
                                            >
                                                <Icon className="size-5" />
                                            </span>
                                            <span className="flex min-w-0 flex-1 flex-col">
                                                <span className="font-semibold">{option.label}</span>
                                                <span className="text-xs text-muted-foreground">{option.description}</span>
                                            </span>
                                            <span
                                                aria-hidden
                                                className={cn(
                                                    'flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                                                    isSelected ? option.checkClassName : 'border-input'
                                                )}
                                            >
                                                {isSelected && <Check className="size-3" strokeWidth={3} />}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </Field>
                    )}
                />

                <div className="-mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-muted/60 px-3 py-2.5 text-xs text-muted-foreground">
                    <span className="font-medium">Status change</span>
                    <RequestStatusBadge status={request.status} />
                    <ArrowRight className="size-3.5 shrink-0" aria-label="becomes" />
                    <RequestStatusBadge status={selected.nextStatus} />
                </div>

                {isRejecting && (
                    <Controller
                        name="reasonId"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field
                                data-invalid={fieldState.invalid}
                                className={cn(
                                    'animate-in rounded-xl border border-rose-200 bg-rose-50/60 p-4 duration-200 fade-in-0 slide-in-from-top-1',
                                    'dark:border-rose-500/25 dark:bg-rose-500/5',
                                    fieldState.invalid && 'border-rose-400'
                                )}
                            >
                                <div className="flex items-start gap-3">
                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                                        <MessageSquareWarning className="size-4" />
                                    </span>
                                    <div className="flex flex-col gap-0.5">
                                        <FieldLabel id="reason-label">
                                            <span>
                                                Rejection reason<span className="ml-1 text-destructive">*</span>
                                            </span>
                                        </FieldLabel>
                                        <p className="text-xs text-muted-foreground">Shown to the requester in the decision history.</p>
                                    </div>
                                </div>

                                <div role="radiogroup" aria-labelledby="reason-label" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    {hodRejectionReasons.map((reason) => {
                                        const isSelected = field.value === reason.id;

                                        return (
                                            <button
                                                key={reason.id}
                                                type="button"
                                                role="radio"
                                                aria-checked={isSelected}
                                                disabled={isPending}
                                                onClick={() => field.onChange(reason.id)}
                                                onBlur={field.onBlur}
                                                className={cn(
                                                    'flex items-center gap-2.5 rounded-lg border bg-background px-3 py-2.5 text-start text-sm transition-all outline-none',
                                                    'hover:border-rose-300 focus-visible:ring-[3px] focus-visible:ring-rose-500/30 disabled:cursor-not-allowed',
                                                    isSelected && 'border-rose-400 text-rose-700 ring-2 ring-rose-500/15 dark:text-rose-300'
                                                )}
                                            >
                                                <span
                                                    aria-hidden
                                                    className={cn(
                                                        'flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                                                        isSelected ? 'border-rose-500 bg-rose-500 text-white' : 'border-input'
                                                    )}
                                                >
                                                    {isSelected && <Check className="size-2.5" strokeWidth={3.5} />}
                                                </span>
                                                <span className="min-w-0">{reason.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />
                )}

                <TextArea
                    form={form}
                    name="comments"
                    label="Comments"
                    rows={3}
                    placeholder={isRejecting ? 'Add anything that helps the requester understand your decision.' : 'Add context for the Technology team.'}
                    description={`Optional · ${comments.length}/${approvalCommentMaxLength} characters`}
                />
            </div>

            <div className="flex flex-col-reverse gap-2 border-t bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant={isRejecting ? 'destructive' : 'default'}
                    disabled={isPending}
                    className={cn('sm:min-w-44', !isRejecting && 'bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600')}
                >
                    {isPending ? <Loader2Icon className="size-4 animate-spin" /> : <selected.icon className="size-4" />}
                    {isRejecting ? 'Reject request' : 'Approve request'}
                </Button>
            </div>
        </Form>
    );
}
