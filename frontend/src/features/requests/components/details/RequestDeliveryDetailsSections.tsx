'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import { CheckCircle2, Code2, ExternalLink, FlaskConical, Gauge, ListChecks, Rocket, ShieldCheck } from 'lucide-react';

import StatusBadge from '@/components/ui/StatusBadge';
import UserChip from '@/components/ui/UserChip';
import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';

import type { RequestDetails } from '../../types/RequestDetails';
import { TechnicalSeverityBadge } from '../RequestBadges';

import { DetailItem, DetailText } from './RequestDetailFields';
import RequestDetailsSection from './RequestDetailsSection';

type RequestDeliveryDetailsSectionsProps = {
    request: RequestDetails;
};

export default function RequestDeliveryDetailsSections({
    request,
}: RequestDeliveryDetailsSectionsProps): JSX.Element {
    const { t } = useLocale();
    const hasTriageOrAssessment = Boolean(request.triagedAt || request.assessedAt);
    const hasRequirements = Boolean(
        request.plannedAt || request.finalizedSpecification || request.acceptanceCriteria
    );
    const hasDelivery = Boolean(
        request.scheduledAt ||
            request.developmentStartedAt ||
            request.developmentCompletedAt
    );
    const qaResults = request.qaResults ?? [];
    const uatResults = request.uatResults ?? [];
    const hasReleaseOrClosure = Boolean(
        request.releaseApprovedAt ||
            request.releasedAt ||
            request.releaseInfo?.version ||
            request.closedAt ||
            request.productionVerified
    );

    return (
        <>
            {hasTriageOrAssessment && (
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
                        {request.technicalRisks && (
                            <DetailText label="Technical Risks" value={request.technicalRisks} />
                        )}
                        {request.technicalDependencies && (
                            <DetailText label="Technical Dependencies" value={request.technicalDependencies} />
                        )}
                    </dl>
                </RequestDetailsSection>
            )}

            {hasRequirements && (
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

            {hasDelivery && (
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
                    </dl>
                </RequestDetailsSection>
            )}

            {qaResults.length > 0 && (
                <RequestDetailsSection title={t.details.qaVerification} icon={FlaskConical}>
                    <div className="flex flex-col gap-3">
                        {qaResults.map((result) => (
                            <div key={result.id} className="rounded-lg border bg-muted/20 p-3.5 text-sm">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <StatusBadge tone={result.status === 'PASSED' ? 'green' : 'red'}>
                                            {result.status}
                                        </StatusBadge>
                                        <UserChip name={result.testedBy.name || result.testedBy.email} />
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                        {dayjs(result.createdAt).format(appConfig.formatter.dateTime)}
                                    </span>
                                </div>
                                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                                    <span>
                                        Acceptance criteria verified:{' '}
                                        <strong className="text-foreground">
                                            {result.acceptanceCriteriaVerified ? t.common.yes : t.common.no}
                                        </strong>
                                    </span>
                                    <span>
                                        Regression testing completed:{' '}
                                        <strong className="text-foreground">
                                            {result.regressionTestingCompleted ? t.common.yes : t.common.no}
                                        </strong>
                                    </span>
                                </div>
                                {result.notes && <p className="mt-2 text-xs text-foreground">{result.notes}</p>}
                                {result.failureDetails && (
                                    <p className="mt-2 text-xs text-destructive">{result.failureDetails}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </RequestDetailsSection>
            )}

            {uatResults.length > 0 && (
                <RequestDetailsSection title={t.details.uatResults} icon={CheckCircle2}>
                    <div className="flex flex-col gap-3">
                        {uatResults.map((result) => (
                            <div key={result.id} className="rounded-lg border bg-muted/20 p-3.5 text-sm">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <StatusBadge tone={result.status === 'APPROVED' ? 'green' : 'red'}>
                                            {result.status}
                                        </StatusBadge>
                                        <UserChip name={result.decidedBy.name || result.decidedBy.email} />
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                        {dayjs(result.createdAt).format(appConfig.formatter.dateTime)}
                                    </span>
                                </div>
                                {result.feedback && <p className="mt-2 text-xs text-foreground">{result.feedback}</p>}
                            </div>
                        ))}
                    </div>
                </RequestDetailsSection>
            )}

            {hasReleaseOrClosure && (
                <RequestDetailsSection title={t.details.releaseAndClosure} icon={request.closedAt ? ShieldCheck : Rocket}>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {request.releaseApprovedBy && (
                            <DetailItem label={t.details.releaseAuthorizedBy}>
                                <UserChip name={request.releaseApprovedBy.name || request.releaseApprovedBy.email} />
                            </DetailItem>
                        )}
                        {request.releaseApprovedAt && (
                            <DetailItem label="Release Authorized At">
                                {dayjs(request.releaseApprovedAt).format(appConfig.formatter.dateTime)}
                            </DetailItem>
                        )}
                        {(request.releaseInfo?.version || request.releaseVersion) && (
                            <DetailItem label="Release Version">
                                {request.releaseInfo?.version || request.releaseVersion}
                            </DetailItem>
                        )}
                        {(request.releaseInfo?.releasedAt || request.releasedAt) && (
                            <DetailItem label="Release Date">
                                {dayjs(request.releaseInfo?.releasedAt || request.releasedAt).format(
                                    appConfig.formatter.dateTime
                                )}
                            </DetailItem>
                        )}
                        {request.releasedBy && (
                            <DetailItem label="Released By">
                                <UserChip name={request.releasedBy.name || request.releasedBy.email} />
                            </DetailItem>
                        )}
                        {typeof request.productionVerified === 'boolean' && (request.closedAt || request.productionVerified) && (
                            <DetailItem label={t.details.productionVerified}>
                                {request.productionVerified ? t.common.yes : t.common.no}
                            </DetailItem>
                        )}
                        {request.closedBy && (
                            <DetailItem label={t.details.closedBy}>
                                <UserChip name={request.closedBy.name || request.closedBy.email} />
                            </DetailItem>
                        )}
                        {request.closedAt && (
                            <DetailItem label={t.details.closedAt}>
                                {dayjs(request.closedAt).format(appConfig.formatter.dateTime)}
                            </DetailItem>
                        )}
                        {request.releaseApprovalNotes && (
                            <DetailText label="Release Approval Notes" value={request.releaseApprovalNotes} />
                        )}
                        {(request.releaseInfo?.notes || request.releaseNotes) && (
                            <DetailText
                                label="Release Notes"
                                value={(request.releaseInfo?.notes || request.releaseNotes) as string}
                            />
                        )}
                        {request.productionVerificationNotes && (
                            <DetailText
                                label={t.details.verificationNotes}
                                value={request.productionVerificationNotes}
                            />
                        )}
                    </dl>
                </RequestDetailsSection>
            )}
        </>
    );
}
