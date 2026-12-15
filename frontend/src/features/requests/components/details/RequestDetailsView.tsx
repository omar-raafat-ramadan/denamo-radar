'use client';

import type { JSX, ReactNode } from 'react';

import dayjs from 'dayjs';
import {
    ArrowLeft,
    Bug,
    CircleAlert,
    Code2,
    ExternalLink,
    FileQuestion,
    FileText,
    Gauge,
    ListChecks,
    RotateCw,
    Sparkles,
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import StateView from '@/components/ui/StateView';
import UserChip from '@/components/ui/UserChip';
import VerticalStepper from '@/components/ui/VerticalStepper';
import { appConfig } from '@/config/appConfig';

import { getRequestWorkflow } from '../../functions/getRequestWorkflow';
import useFetchRequestDetails from '../../hooks/useFetchRequestDetails';
import { requestsRoutes } from '../../routes/requestsRoutes';
import RequestAttachmentList from '../RequestAttachmentList';
import {
    BusinessImpactBadge,
    RequestPriorityBadge,
    RequestStatusBadge,
    RequestTypeLabel,
    TechnicalSeverityBadge,
} from '../RequestBadges';

import RequestComments from './RequestComments';
import RequestDecisionHistory from './RequestDecisionHistory';
import RequestDetailsActions from './RequestDetailsActions';
import RequestDetailsSection from './RequestDetailsSection';
import RequestDetailsSkeleton from './RequestDetailsSkeleton';

function DetailItem({ label, children }: { label: string; children: ReactNode }): JSX.Element {
    return (
        <div className="flex flex-col gap-1">
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className="text-sm">{children}</dd>
        </div>
    );
}

function DetailText({ label, value }: { label: string; value: string }): JSX.Element {
    return (
        <div className="col-span-full flex flex-col gap-1">
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className="text-sm whitespace-pre-wrap">{value}</dd>
        </div>
    );
}

export default function RequestDetailsView({ id }: { id: string }): JSX.Element {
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
    const moduleDisplay =
        request.gearModule?.isOther && request.gearModuleOther
            ? `${request.gearModule.name} (${request.gearModuleOther})`
            : (request.gearModule?.name ?? '—');

    const affectedDeptDisplay = [
        ...request.affectedDepartments,
        ...(request.affectedDepartmentsOther ? [request.affectedDepartmentsOther] : []),
    ].join(', ');

    return (
        <div className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <Link
                href={requestsRoutes.pages.list()}
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
                <ArrowLeft className="size-4" /> Back to requests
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
                        <span className="font-medium text-foreground">{request.requester.name || request.requester.email}</span> (
                        {request.department.name}) · Created {dayjs(request.createdAt).format(appConfig.formatter.dateTime)}
                    </p>
                </div>
            </header>

            <RequestDetailsActions request={request} />

            {/* Rejection / Decline Banner */}
            {(request.decisionReason || request.decisionComment || request.deferralReason) && (
                <section className="rounded-xl border border-amber-300/60 bg-amber-50/50 p-4 text-sm dark:border-amber-500/30 dark:bg-amber-500/5">
                    <h2 className="font-semibold text-amber-800 dark:text-amber-300">Decision Details</h2>
                    {request.decisionReason && (
                        <p className="mt-1">
                            <span className="font-medium">Reason:</span> {request.decisionReason.label}
                        </p>
                    )}
                    {request.deferralReason && (
                        <p className="mt-1">
                            <span className="font-medium">Deferral reason:</span> {request.deferralReason}
                        </p>
                    )}
                    {request.decisionComment && <p className="mt-1 text-muted-foreground">{request.decisionComment}</p>}
                </section>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
                    {/* Overview */}
                    <RequestDetailsSection title="General Information" icon={FileText}>
                        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <DetailItem label="Requester">
                                <UserChip name={request.requester.name || request.requester.email} />
                            </DetailItem>
                            <DetailItem label="Department">{request.department.name}</DetailItem>
                            <DetailItem label="Gear Module">{moduleDisplay}</DetailItem>
                            <DetailItem label="Business Impact">
                                <BusinessImpactBadge impact={request.businessImpact} />
                            </DetailItem>
                            <DetailItem label="Approving HOD">
                                {request.approvingHod ? request.approvingHod.name || request.approvingHod.email : '—'}
                            </DetailItem>
                            {request.relatedRecordId && (
                                <DetailItem label="Related Record ID">{request.relatedRecordId}</DetailItem>
                            )}
                            {request.additionalNotes && <DetailText label="Additional Notes" value={request.additionalNotes} />}
                        </dl>
                    </RequestDetailsSection>

                    {/* Type-specific details */}
                    {request.type === 'DEFECT' ? (
                        <RequestDetailsSection title="Defect Details" icon={Bug}>
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {request.affectedScreen && <DetailItem label="Affected Screen">{request.affectedScreen}</DetailItem>}
                                {request.issueFrequency && <DetailItem label="Frequency">{request.issueFrequency}</DetailItem>}
                                {request.whoIsAffected && <DetailItem label="Who Is Affected">{request.whoIsAffected}</DetailItem>}
                                {request.deviceBrowser && <DetailItem label="Device / Browser">{request.deviceBrowser}</DetailItem>}
                                {request.workaroundAvailable !== null && (
                                    <DetailItem label="Workaround Available">
                                        {request.workaroundAvailable ? 'Yes' : 'No'}
                                    </DetailItem>
                                )}
                                {request.workaroundDescription && (
                                    <DetailText label="Workaround Description" value={request.workaroundDescription} />
                                )}
                                {request.stepsToReproduce && (
                                    <DetailText label="Steps to Reproduce" value={request.stepsToReproduce} />
                                )}
                                {request.actualResult && <DetailText label="Actual Result" value={request.actualResult} />}
                                {request.expectedResult && <DetailText label="Expected Result" value={request.expectedResult} />}
                            </dl>
                        </RequestDetailsSection>
                    ) : (
                        <RequestDetailsSection title="Feature / Enhancement Details" icon={Sparkles}>
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {affectedDeptDisplay && (
                                    <DetailItem label="Affected Departments">{affectedDeptDisplay}</DetailItem>
                                )}
                                {request.preferredDeliveryDate && (
                                    <DetailItem label="Preferred Delivery Date">
                                        {dayjs(request.preferredDeliveryDate).format(appConfig.formatter.date)}
                                    </DetailItem>
                                )}
                                {request.businessDeadlineReason && (
                                    <DetailText label="Deadline Reason" value={request.businessDeadlineReason} />
                                )}
                                {request.currentProcessPainPoint && (
                                    <DetailText label="Current Process / Pain Point" value={request.currentProcessPainPoint} />
                                )}
                                {request.requestedFunctionality && (
                                    <DetailText label="Requested Functionality" value={request.requestedFunctionality} />
                                )}
                                {request.expectedBusinessOutcome && (
                                    <DetailText label="Expected Business Outcome" value={request.expectedBusinessOutcome} />
                                )}
                            </dl>
                        </RequestDetailsSection>
                    )}

                    {/* Attachments */}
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

                    {/* Triage & Technical Assessment */}
                    {(request.triagedAt || request.assessedAt) && (
                        <RequestDetailsSection title="Triage & Technical Assessment" icon={Gauge}>
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {request.assignedTeam && <DetailItem label="Assigned Team">{request.assignedTeam}</DetailItem>}
                                {request.technicalSeverity && (
                                    <DetailItem label="Technical Severity">
                                        <TechnicalSeverityBadge severity={request.technicalSeverity} />
                                    </DetailItem>
                                )}
                                {request.estimatedEffort && (
                                    <DetailItem label="Estimated Effort">{request.estimatedEffort}</DetailItem>
                                )}
                                {request.type === 'DEFECT' && request.isReproducible !== null && (
                                    <DetailItem label="Reproducible">{request.isReproducible ? 'Yes' : 'No'}</DetailItem>
                                )}
                                {request.triageNotes && <DetailText label="Triage Notes" value={request.triageNotes} />}
                                {request.reproducibilityNotes && (
                                    <DetailText label="Reproducibility Notes" value={request.reproducibilityNotes} />
                                )}
                                {request.technicalImpact && (
                                    <DetailText label="Technical Impact" value={request.technicalImpact} />
                                )}
                                {request.technicalRisks && <DetailText label="Technical Risks" value={request.technicalRisks} />}
                                {request.technicalDependencies && (
                                    <DetailText label="Technical Dependencies" value={request.technicalDependencies} />
                                )}
                            </dl>
                        </RequestDetailsSection>
                    )}

                    {/* Requirements Readiness */}
                    {(request.plannedAt || request.finalizedSpecification || request.acceptanceCriteria) && (
                        <RequestDetailsSection title="Requirements & Definition of Ready" icon={ListChecks}>
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <DetailItem label="Definition of Ready Confirmed">
                                    {request.definitionOfReadyConfirmed ? 'Yes' : 'No'}
                                </DetailItem>
                                {request.stakeholdersConsulted && (
                                    <DetailItem label="Stakeholders Consulted">{request.stakeholdersConsulted}</DetailItem>
                                )}
                                {request.finalizedSpecification && (
                                    <DetailText label="Finalized Specification" value={request.finalizedSpecification} />
                                )}
                                {request.acceptanceCriteria && (
                                    <DetailText label="Acceptance Criteria" value={request.acceptanceCriteria} />
                                )}
                                {request.readinessDependencies && (
                                    <DetailText label="Readiness Dependencies" value={request.readinessDependencies} />
                                )}
                            </dl>
                        </RequestDetailsSection>
                    )}

                    {/* Development & Delivery */}
                    {(request.scheduledAt ||
                        request.developmentStartedAt ||
                        request.developmentCompletedAt ||
                        request.releaseInfo?.version) && (
                        <RequestDetailsSection title="Development & Delivery" icon={Code2}>
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {request.developmentPlanType && (
                                    <DetailItem label="Plan Type">
                                        {request.developmentPlanType}
                                        {request.sprintName ? ` — ${request.sprintName}` : ''}
                                    </DetailItem>
                                )}
                                {request.assignedDeveloper && (
                                    <DetailItem label="Assigned Developer">
                                        <UserChip name={request.assignedDeveloper.name || request.assignedDeveloper.email} />
                                    </DetailItem>
                                )}
                                {request.targetStartDate && (
                                    <DetailItem label="Target Start">
                                        {dayjs(request.targetStartDate).format(appConfig.formatter.date)}
                                    </DetailItem>
                                )}
                                {request.targetCompletionDate && (
                                    <DetailItem label="Target Completion">
                                        {dayjs(request.targetCompletionDate).format(appConfig.formatter.date)}
                                    </DetailItem>
                                )}
                                {request.pullRequestUrl && (
                                    <DetailItem label="Pull Request">
                                        <a
                                            href={request.pullRequestUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-primary hover:underline"
                                        >
                                            View PR <ExternalLink className="size-3.5" />
                                        </a>
                                    </DetailItem>
                                )}
                                {request.releaseInfo?.version && (
                                    <DetailItem label="Release Version">{request.releaseInfo.version}</DetailItem>
                                )}
                                {request.releaseInfo?.releasedAt && (
                                    <DetailItem label="Release Date">
                                        {dayjs(request.releaseInfo.releasedAt).format(appConfig.formatter.dateTime)}
                                    </DetailItem>
                                )}
                                {request.developmentNotes && (
                                    <DetailText label="Development Notes" value={request.developmentNotes} />
                                )}
                                {request.implementationNotes && (
                                    <DetailText label="Implementation Notes" value={request.implementationNotes} />
                                )}
                                {request.codeReviewNotes && (
                                    <DetailText label="Code Review Notes" value={request.codeReviewNotes} />
                                )}
                                {request.releaseInfo?.notes && (
                                    <DetailText label="Release Notes" value={request.releaseInfo.notes} />
                                )}
                            </dl>
                        </RequestDetailsSection>
                    )}

                    <RequestComments requestId={request.id} />

                    <RequestDecisionHistory request={request} />
                </div>

                {/* Workflow Sidebar */}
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
