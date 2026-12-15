'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import { ArrowLeft, CircleAlert, FileQuestion, RotateCw } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import StateView from '@/components/ui/StateView';
import VerticalStepper from '@/components/ui/VerticalStepper';
import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';

import { getRequestWorkflow } from '../../functions/getRequestWorkflow';
import useFetchRequestDetails from '../../hooks/useFetchRequestDetails';
import { requestsRoutes } from '../../routes/requestsRoutes';
import RequestAttachmentList from '../RequestAttachmentList';
import {
    RequestPriorityBadge,
    RequestStatusBadge,
    RequestTypeLabel,
    TechnicalSeverityBadge,
} from '../RequestBadges';

import RequestComments from './RequestComments';
import RequestCoreDetailsSections from './RequestCoreDetailsSections';
import RequestDecisionHistory from './RequestDecisionHistory';
import RequestDeliveryDetailsSections from './RequestDeliveryDetailsSections';
import RequestDetailsActions from './RequestDetailsActions';
import RequestDetailsSkeleton from './RequestDetailsSkeleton';

export default function RequestDetailsView({ id }: { id: string }): JSX.Element {
    const { t } = useLocale();
    const { request, showLoader, isNotFound, isError, refetch } = useFetchRequestDetails({ id });

    if (showLoader) return <RequestDetailsSkeleton />;

    if (isNotFound) {
        return (
            <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
                <StateView
                    icon={<FileQuestion />}
                    title="Request not found"
                    description="It may have been removed, or you may not have permission to view it."
                    action={
                        <Link href={requestsRoutes.pages.list()} className={buttonVariants({ variant: 'outline' })}>
                            <ArrowLeft className="size-4" /> Back to requests
                        </Link>
                    }
                    className="rounded-xl border bg-card py-20"
                />
            </div>
        );
    }

    if (isError || !request) {
        return (
            <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
                <StateView
                    variant="destructive"
                    icon={<CircleAlert />}
                    title="Couldn't load request"
                    description="Something went wrong while fetching this request."
                    action={
                        <Button variant="outline" onClick={refetch}>
                            <RotateCw className="size-4" /> Try again
                        </Button>
                    }
                    className="rounded-xl border bg-card py-20"
                />
            </div>
        );
    }

    const steps = getRequestWorkflow(request);
    const decisionOwner =
        request.status === 'HOD_REJECTED'
            ? request.hodDecisionBy
            : request.status === 'DEFERRED'
              ? request.prioritizedBy
              : request.prioritizedBy ?? request.triagedBy ?? request.hodDecisionBy ?? null;
    const decisionAt =
        request.status === 'HOD_REJECTED'
            ? request.hodDecisionAt
            : request.status === 'DEFERRED'
              ? request.prioritizedAt
              : request.prioritizedAt ?? request.triagedAt ?? request.hodDecisionAt ?? null;

    return (
        <div className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <Link
                href={requestsRoutes.pages.list()}
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
                <ArrowLeft className="size-4" /> {t.common.backToRequests}
            </Link>

            <header className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">{request.trackingId ?? 'DRAFT'}</span>
                        <RequestStatusBadge status={request.status} />
                        <RequestTypeLabel type={request.type} />
                        {request.priority && <RequestPriorityBadge priority={request.priority} />}
                        {request.technicalSeverity && <TechnicalSeverityBadge severity={request.technicalSeverity} />}
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-pretty sm:text-3xl">
                        {request.title || 'Untitled draft'}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Submitted by{' '}
                        <span className="font-medium text-foreground">
                            {request.requester.name || request.requester.email}
                        </span>{' '}
                        ({request.department.name}) · Created{' '}
                        {dayjs(request.createdAt).format(appConfig.formatter.dateTime)}
                    </p>
                </div>
            </header>

            <RequestDetailsActions request={request} />

            {(request.decisionReason || request.decisionComment || request.deferralReason) && (
                <section className="rounded-xl border border-amber-300/60 bg-amber-50/50 p-4 text-sm dark:border-amber-500/30 dark:bg-amber-500/5">
                    <h2 className="font-semibold text-amber-800 dark:text-amber-300">{t.details.decisionDetails}</h2>
                    {decisionOwner && (
                        <p className="mt-1">
                            <span className="font-medium">{t.details.decisionOwner}:</span>{' '}
                            {decisionOwner.name || decisionOwner.email} ({decisionOwner.role.replace(/_/g, ' ')})
                            {decisionAt ? ` · ${dayjs(decisionAt).format(appConfig.formatter.dateTime)}` : ''}
                        </p>
                    )}
                    {request.decisionReason && (
                        <p className="mt-1">
                            <span className="font-medium">{t.details.decisionReason}:</span>{' '}
                            {request.decisionReason.label}
                        </p>
                    )}
                    {request.deferralReason && (
                        <p className="mt-1">
                            <span className="font-medium">{t.details.deferralReason}:</span> {request.deferralReason}
                        </p>
                    )}
                    {request.decisionComment && (
                        <p className="mt-1 text-muted-foreground">{request.decisionComment}</p>
                    )}
                </section>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
                    <RequestCoreDetailsSections request={request} />

                    {request.attachments.length > 0 && (
                        <section className="rounded-xl border bg-card p-5 shadow-xs sm:p-6">
                            <h2 className="mb-3 text-sm font-bold">Attachments ({request.attachments.length})</h2>
                            <RequestAttachmentList
                                requestId={request.id}
                                attachments={request.attachments}
                                canDelete={request.availableActions.includes('EDIT')}
                            />
                        </section>
                    )}

                    <RequestDeliveryDetailsSections request={request} />

                    <RequestComments requestId={request.id} />

                    <RequestDecisionHistory request={request} />
                </div>

                <aside className="flex flex-col gap-6">
                    <section className="rounded-xl border bg-card p-5 shadow-xs">
                        <h2 className="mb-4 text-sm font-bold">Workflow Progress</h2>
                        <VerticalStepper steps={steps} />
                    </section>
                </aside>
            </div>
        </div>
    );
}
