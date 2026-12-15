'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import { ArrowLeft, CalendarClock, FileQuestion, FileText, History, Info, Paperclip, Rocket, Route, Zap } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import Callout from '@/components/ui/Callout';
import CopyButton from '@/components/ui/CopyButton';
import type { DescriptionListItem } from '@/components/ui/DescriptionList';
import DescriptionList from '@/components/ui/DescriptionList';
import StateView from '@/components/ui/StateView';
import UserChip from '@/components/ui/UserChip';
import VerticalStepper from '@/components/ui/VerticalStepper';
import { appConfig } from '@/config/appConfig';

import {
    affectedDepartmentOptions,
    affectedUsersOptions,
    deviceBrowserOptions,
    issueFrequencyOptions,
    workaroundOptions,
} from '../../constants/requestFormOptions';
import { gearModuleOptions } from '../../constants/requestOptions';
import { getRequestWorkflow } from '../../functions/getRequestWorkflow';
import { isExpedited } from '../../functions/mockRequestStore';
import useFetchRequestDetails from '../../hooks/useFetchRequestDetails';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestDetails } from '../../types/RequestDetails';
import RequestAttachmentList from '../RequestAttachmentList';
import { BusinessImpactBadge, RequestStatusBadge, RequestTypeLabel } from '../RequestBadges';

import RequestDecisionHistory from './RequestDecisionHistory';
import RequestDetailsActions from './RequestDetailsActions';
import RequestDetailsSection from './RequestDetailsSection';
import RequestDetailsSkeleton from './RequestDetailsSkeleton';

function optionLabel(options: readonly { value: string; label: string }[], value: string | undefined): string | undefined {
    return options.find((option) => option.value === value)?.label;
}

function formatDate(value: string | null | undefined, format = appConfig.formatter.date): string | undefined {
    return value ? dayjs(value).format(format) : undefined;
}

function getGeneralItems(request: RequestDetails): DescriptionListItem[] {
    return [
        {
            id: 'module',
            label: 'Gear module',
            value: request.gearModule === 'other' && request.otherModule ? `Other · ${request.otherModule}` : gearModuleOptions[request.gearModule].label,
        },
        { id: 'impact', label: 'Business impact', value: <BusinessImpactBadge impact={request.businessImpact} /> },
        { id: 'requester', label: 'Requester', value: <UserChip name={request.requester.name} /> },
        { id: 'department', label: 'Department', value: request.department },
        { id: 'hod', label: 'Approving HOD', value: <UserChip name={request.approvingHod.name} /> },
        { id: 'record', label: 'Related record ID', value: request.relatedRecordId && <span className="font-mono">{request.relatedRecordId}</span> },
        { id: 'created', label: 'Created', value: formatDate(request.createdAt, appConfig.formatter.dateTime) },
        { id: 'updated', label: 'Last updated', value: formatDate(request.updatedAt, appConfig.formatter.dateTime) },
    ];
}

function getRequestItems(request: RequestDetails): DescriptionListItem[] {
    if (request.defect) {
        const defect = request.defect;
        return [
            { id: 'screen', label: 'Affected screen', value: defect.affectedScreen },
            { id: 'frequency', label: 'How often', value: optionLabel(issueFrequencyOptions, defect.issueFrequency) },
            { id: 'users', label: 'Affected users', value: optionLabel(affectedUsersOptions, defect.affectedUsers) },
            { id: 'device', label: 'Device / browser', value: optionLabel(deviceBrowserOptions, defect.deviceBrowser) },
            { id: 'steps', label: 'Steps to reproduce', value: defect.stepsToReproduce, isFullWidth: true },
            { id: 'actual', label: 'Actual result', value: defect.actualResult, isFullWidth: true },
            { id: 'expected', label: 'Expected result', value: defect.expectedResult, isFullWidth: true },
            { id: 'workaround', label: 'Workaround available', value: optionLabel(workaroundOptions, defect.workaroundAvailable) },
            ...(defect.workaroundAvailable === 'yes'
                ? [{ id: 'workaroundDescription', label: 'Workaround', value: defect.workaroundDescription, isFullWidth: true }]
                : []),
            { id: 'notes', label: 'Additional notes', value: defect.additionalNotes, isFullWidth: true },
        ];
    }

    if (request.enhancement) {
        const enhancement = request.enhancement;
        return [
            { id: 'current', label: 'Current process', value: enhancement.currentProcess, isFullWidth: true },
            { id: 'requested', label: 'Requested functionality', value: enhancement.requestedFunctionality, isFullWidth: true },
            { id: 'outcome', label: 'Expected business outcome', value: enhancement.expectedBusinessOutcome, isFullWidth: true },
            {
                id: 'departments',
                label: 'Affected departments',
                value: enhancement.affectedDepartments
                    .map((department) => affectedDepartmentOptions.find((option) => option.id === department)?.title)
                    .filter(Boolean)
                    .join(', '),
            },
            { id: 'delivery', label: 'Preferred delivery date', value: formatDate(enhancement.preferredDeliveryDate) },
            { id: 'deadline', label: 'Deadline reason', value: enhancement.businessDeadlineReason, isFullWidth: true },
            { id: 'details', label: 'Additional details', value: enhancement.additionalDetails, isFullWidth: true },
        ];
    }

    return [];
}

export default function RequestDetailsView({ id }: { id: string }): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { request, isNotFound, showLoader } = useFetchRequestDetails({ id });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (showLoader) return <RequestDetailsSkeleton />;

    if (isNotFound || !request) {
        return (
            <StateView
                icon={<FileQuestion />}
                title="Request not found"
                description="It may have been removed, or the link is incorrect."
                action={
                    <Link href={requestsRoutes.pages.list()} className={buttonVariants({ variant: 'outline' })}>
                        Back to My Requests
                    </Link>
                }
                className="min-h-[60vh]"
            />
        );
    }

    const expedited = isExpedited(request) && request.status !== 'draft';

    return (
        <div className="flex w-full min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-4">
                <Link
                    href={requestsRoutes.pages.list()}
                    className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-4" /> Back to My Requests
                </Link>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex min-w-0 flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <CopyButton value={request.trackingId} aria-label={`Copy tracking ID ${request.trackingId}`} className="px-2 py-1 text-xs" />
                            <RequestStatusBadge status={request.status} />
                            <span className="text-sm text-muted-foreground">
                                <RequestTypeLabel type={request.type} />
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{request.title}</h1>
                    </div>
                    <RequestDetailsActions request={request} />
                </div>
                {expedited && (
                    <Callout tone="orange" icon={Zap} title="Expedited as a critical defect">
                        This request skipped HOD approval and went straight to Technology triage. {request.approvingHod.name} was notified.
                    </Callout>
                )}
                {request.status === 'draft' && (
                    <Callout tone="amber" title="This is a draft">
                        It hasn’t been sent for approval. Continue the draft to submit it.
                    </Callout>
                )}
            </header>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]">
                <div className="flex min-w-0 flex-col gap-6">
                    <RequestDetailsSection title="General information" icon={Info}>
                        <DescriptionList items={getGeneralItems(request)} />
                    </RequestDetailsSection>

                    <RequestDetailsSection title={request.type === 'defect' ? 'Defect details' : 'Enhancement details'} icon={FileText}>
                        <DescriptionList items={getRequestItems(request)} />
                    </RequestDetailsSection>

                    <RequestDetailsSection
                        title="Attachments"
                        icon={Paperclip}
                        action={<span className="text-xs text-muted-foreground tabular-nums">{request.attachments.length}</span>}
                    >
                        {request.attachments.length > 0 ? (
                            <RequestAttachmentList attachments={request.attachments} />
                        ) : (
                            <p className="text-sm text-muted-foreground">No attachments were added.</p>
                        )}
                    </RequestDetailsSection>

                    <RequestDetailsSection title="Decision history" icon={History}>
                        <RequestDecisionHistory decisions={request.decisionHistory} />
                    </RequestDetailsSection>
                </div>

                <aside className="flex flex-col gap-4 xl:sticky xl:top-6 xl:self-start">
                    <RequestDetailsSection title="Workflow" icon={Route} className="sm:p-5">
                        <dl className="mb-5 flex flex-col divide-y divide-border/70 rounded-lg bg-muted/40 px-3 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5">
                                <dt className="shrink-0 text-xs text-muted-foreground">Current status</dt>
                                <dd className="min-w-0">
                                    <RequestStatusBadge status={request.status} />
                                </dd>
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5">
                                <dt className="shrink-0 text-xs text-muted-foreground">Current owner</dt>
                                <dd className="min-w-0">
                                    <UserChip name={request.currentOwner.name} />
                                </dd>
                            </div>
                        </dl>
                        <VerticalStepper steps={getRequestWorkflow(request)} />
                    </RequestDetailsSection>

                    <RequestDetailsSection title="Release information" icon={Rocket} className="sm:p-5">
                        {request.release ? (
                            <DescriptionList
                                columns={2}
                                items={[
                                    { id: 'version', label: 'Version', value: <span className="font-mono">{request.release.version}</span> },
                                    {
                                        id: 'date',
                                        label: request.status === 'closed' ? 'Released on' : 'Planned for',
                                        value: formatDate(request.release.releaseDate),
                                    },
                                    ...(request.release.notes
                                        ? [{ id: 'notes', label: 'Notes', value: request.release.notes, isFullWidth: true }]
                                        : []),
                                ]}
                            />
                        ) : (
                            <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CalendarClock className="size-4 shrink-0" aria-hidden /> Not scheduled for a release yet.
                            </p>
                        )}
                    </RequestDetailsSection>
                </aside>
            </div>
        </div>
    );
}
