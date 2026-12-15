'use client';

import type { JSX } from 'react';
import { useEffect, useRef } from 'react';

import { ArrowLeft, Building2, Check, CircleCheck, Clock, Eye, Layers, Paperclip, Plus, Zap } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import Callout from '@/components/ui/Callout';
import CopyButton from '@/components/ui/CopyButton';
import UserChip from '@/components/ui/UserChip';
import { cn } from '@/components/utils';
import { useLocale } from '@/i18n/LocaleProvider';

import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestUpserted } from '../../types/RequestUpserted';
import { BusinessImpactBadge, RequestStatusBadge, RequestTypeLabel } from '../RequestBadges';

type RequestSubmittedConfirmationProps = {
    request: RequestUpserted;
    onStartNewRequest: () => void;
};

export default function RequestSubmittedConfirmation({
    request,
    onStartNewRequest,
}: RequestSubmittedConfirmationProps): JSX.Element {
    const { locale, t } = useLocale();
    const containerRef = useRef<HTMLElement>(null);
    const isExpedited = request.status === 'PENDING_TECH_REVIEW' && request.type === 'DEFECT';
    const tracking = request.trackingId ?? request.id;

    const moduleLabel = request.gearModule?.isOther
        ? request.gearModuleOther || request.gearModule.name
        : request.gearModule?.name;
    const attachmentsCount = request.attachments?.length ?? request._count?.attachments ?? 0;

    const submittedTimestamp = request.submittedAt ?? request.createdAt;
    const formattedSubmittedAt = submittedTimestamp
        ? new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
              dateStyle: 'medium',
              timeStyle: 'short',
          }).format(new Date(submittedTimestamp))
        : null;

    const steps = isExpedited
        ? [
              { label: t.form.stepSubmitted, state: 'done' as const },
              { label: t.form.stepExpeditedTriage, state: 'current' as const },
              { label: t.form.stepFixVerification, state: 'upcoming' as const },
          ]
        : [
              { label: t.form.stepSubmitted, state: 'done' as const },
              { label: t.form.stepHodApproval, state: 'current' as const },
              { label: t.form.stepTechDelivery, state: 'upcoming' as const },
          ];

    useEffect(() => {
        containerRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        containerRef.current?.focus({ preventScroll: true });
    }, []);

    return (
        <section
            ref={containerRef}
            tabIndex={-1}
            aria-live="polite"
            className="mx-auto flex w-full max-w-2xl scroll-mt-6 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm outline-none"
        >
            {/* Header */}
            <div className="flex flex-col items-center gap-4 border-b bg-gradient-to-b from-emerald-500/[0.07] via-emerald-500/[0.02] to-transparent px-6 pt-8 pb-7 text-center dark:from-emerald-500/[0.12]">
                <span className="flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 ring-8 ring-emerald-500/[0.06] dark:text-emerald-400">
                    <CircleCheck className="size-7" aria-hidden />
                </span>

                <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-bold tracking-tight">{t.form.submittedTitle}</h2>
                    <p className="text-sm text-muted-foreground">{t.form.submittedSubtitle}</p>
                </div>

                <div className="flex flex-col items-center gap-1.5 pt-1">
                    <CopyButton
                        value={tracking}
                        aria-label={`Copy tracking ID ${tracking}`}
                        className="rounded-xl border-border/80 bg-background px-4 py-2 text-sm shadow-xs hover:border-foreground/20 hover:bg-muted/40"
                    >
                        <span className="font-sans text-xs font-medium text-muted-foreground">
                            {t.form.trackingIdLabel}
                        </span>
                        <span className="font-mono text-sm font-semibold tracking-wide text-foreground">
                            {tracking}
                        </span>
                    </CopyButton>
                    <span className="text-[11px] text-muted-foreground/80">{t.form.copyTrackingHint}</span>
                </div>
            </div>

            {/* Body */}
            <div className="flex flex-col gap-5 p-6">
                {isExpedited && (
                    <Callout tone="orange" icon={Zap} title={t.form.criticalDefectTitle}>
                        {t.form.criticalDefectNotice}
                    </Callout>
                )}

                {/* Request summary snapshot */}
                {request.title && (
                    <div className="flex flex-col gap-3 rounded-xl border bg-muted/25 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                                {t.form.summaryTitle}
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                <RequestTypeLabel type={request.type} />
                                {request.businessImpact && <BusinessImpactBadge impact={request.businessImpact} />}
                            </div>
                        </div>

                        <p className="text-sm font-semibold leading-snug text-foreground">{request.title}</p>

                        {(moduleLabel || request.department?.name || attachmentsCount > 0) && (
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                                {moduleLabel && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <Layers className="size-3.5 shrink-0" aria-hidden />
                                        {moduleLabel}
                                    </span>
                                )}
                                {request.department?.name && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <Building2 className="size-3.5 shrink-0" aria-hidden />
                                        {request.department.name}
                                    </span>
                                )}
                                {attachmentsCount > 0 && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <Paperclip className="size-3.5 shrink-0" aria-hidden />
                                        {attachmentsCount}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* What happens next stepper */}
                <div className="flex flex-col gap-3">
                    <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        {t.form.whatHappensNext}
                    </span>
                    <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {steps.map((step, index) => (
                            <li
                                key={step.label}
                                className={cn(
                                    'flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs transition-colors',
                                    step.state === 'done' &&
                                        'border-emerald-500/25 bg-emerald-500/[0.06] text-emerald-700 dark:text-emerald-300',
                                    step.state === 'current' &&
                                        (isExpedited
                                            ? 'border-orange-500/30 bg-orange-500/[0.07] font-medium text-orange-700 dark:text-orange-300'
                                            : 'border-primary/30 bg-primary/[0.06] font-medium text-foreground'),
                                    step.state === 'upcoming' && 'border-dashed bg-muted/20 text-muted-foreground'
                                )}
                            >
                                <span
                                    className={cn(
                                        'flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold',
                                        step.state === 'done' && 'bg-emerald-600 text-white dark:bg-emerald-500',
                                        step.state === 'current' &&
                                            (isExpedited
                                                ? 'bg-orange-500 text-white'
                                                : 'bg-primary text-primary-foreground'),
                                        step.state === 'upcoming' && 'bg-muted text-muted-foreground'
                                    )}
                                >
                                    {step.state === 'done' ? <Check className="size-3" aria-hidden /> : index + 1}
                                </span>
                                <span className="truncate">{step.label}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Status & Ownership metadata */}
                <dl className="flex flex-col divide-y rounded-xl border text-sm">
                    <div className="flex items-center justify-between gap-4 px-4 py-3">
                        <dt className="text-muted-foreground">{t.form.requestStatusLabel}</dt>
                        <dd>
                            <RequestStatusBadge status={request.status} />
                        </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 px-4 py-3">
                        <dt className="text-muted-foreground">{t.form.nextOwnerLabel}</dt>
                        <dd className="min-w-0">
                            {request.currentOwner ? (
                                <UserChip
                                    name={request.currentOwner.name || request.currentOwner.email}
                                    suffix={`· ${request.currentOwner.role.replace(/_/g, ' ')}`}
                                />
                            ) : (
                                <span className="text-muted-foreground">{t.form.techQueue}</span>
                            )}
                        </dd>
                    </div>
                    {formattedSubmittedAt && (
                        <div className="flex items-center justify-between gap-4 px-4 py-3">
                            <dt className="text-muted-foreground">{t.form.submittedAtLabel}</dt>
                            <dd className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                                <Clock className="size-3.5 text-muted-foreground" aria-hidden />
                                {formattedSubmittedAt}
                            </dd>
                        </div>
                    )}
                </dl>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2.5 border-t bg-muted/20 px-6 py-4">
                <Link
                    href={requestsRoutes.pages.details(request.id)}
                    className={cn(buttonVariants({ size: 'lg' }), 'w-full')}
                >
                    <Eye className="size-4" aria-hidden /> {t.common.viewRequest}
                </Link>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Link href={requestsRoutes.pages.list()} className={buttonVariants({ variant: 'outline' })}>
                        <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden /> {t.common.backToMyRequests}
                    </Link>
                    <Button type="button" variant="outline" onClick={onStartNewRequest}>
                        <Plus className="size-4" aria-hidden /> {t.form.submitAnother}
                    </Button>
                </div>
            </div>
        </section>
    );
}
