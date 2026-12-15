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
    const d = t.details;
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
                <RequestDetailsSection title={d.triageAssessment} icon={Gauge}>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {request.assignedTeam && <DetailItem label={d.assignedTeam}>{request.assignedTeam}</DetailItem>}
                        {request.technicalSeverity && (
                            <DetailItem label={d.technicalSeverity}>
                                <TechnicalSeverityBadge severity={request.technicalSeverity} />
                            </DetailItem>
                        )}
                        {request.estimatedEffort && (
                            <DetailItem label={d.estimatedEffort}>{request.estimatedEffort}</DetailItem>
                        )}
                        {request.type === 'DEFECT' && request.isReproducible !== null && (
                            <DetailItem label={d.reproducible}>{request.isReproducible ? t.common.yes : t.common.no}</DetailItem>
                        )}
                        {request.triageNotes && <DetailText label={d.triageNotes} value={request.triageNotes} />}
                        {request.reproducibilityNotes && (
                            <DetailText label={d.reproducibilityNotes} value={request.reproducibilityNotes} />
                        )}
                        {request.technicalImpact && (
                            <DetailText label={d.technicalImpact} value={request.technicalImpact} />
                        )}
                        {request.technicalRisks && (
                            <DetailText label={d.technicalRisks} value={request.technicalRisks} />
                        )}
                        {request.technicalDependencies && (
                            <DetailText label={d.technicalDependencies} value={request.technicalDependencies} />
                        )}
                    </dl>
                </RequestDetailsSection>
            )}

            {hasRequirements && (
                <RequestDetailsSection title={d.requirementsReady} icon={ListChecks}>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <DetailItem label={d.definitionOfReady}>
                            {request.definitionOfReadyConfirmed ? t.common.yes : t.common.no}
                        </DetailItem>
                        {request.stakeholdersConsulted && (
                            <DetailItem label={d.stakeholders}>{request.stakeholdersConsulted}</DetailItem>
                        )}
                        {request.finalizedSpecification && (
                            <DetailText label={d.finalizedSpec} value={request.finalizedSpecification} />
                        )}
                        {request.acceptanceCriteria && (
                            <DetailText label={d.acceptanceCriteria} value={request.acceptanceCriteria} />
                        )}
                        {request.readinessDependencies && (
                            <DetailText label={d.readinessDependencies} value={request.readinessDependencies} />
                        )}
                    </dl>
                </RequestDetailsSection>
            )}

            {hasDelivery && (
                <RequestDetailsSection title={d.developmentDelivery} icon={Code2}>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {request.developmentPlanType && (
                            <DetailItem label={d.planType}>
                                {request.developmentPlanType}
                                {request.sprintName ? ` — ${request.sprintName}` : ''}
                            </DetailItem>
                        )}
                        {request.assignedDeveloper && (
                            <DetailItem label={d.assignedDeveloper}>
                                <UserChip name={request.assignedDeveloper.name || request.assignedDeveloper.email} />
                            </DetailItem>
                        )}
                        {request.targetStartDate && (
                            <DetailItem label={d.targetStart}>
                                {dayjs(request.targetStartDate).format(appConfig.formatter.date)}
                            </DetailItem>
                        )}
                        {request.targetCompletionDate && (
                            <DetailItem label={d.targetCompletion}>
                                {dayjs(request.targetCompletionDate).format(appConfig.formatter.date)}
                            </DetailItem>
                        )}
                        {request.pullRequestUrl && (
                            <DetailItem label={d.pullRequest}>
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
                            <DetailItem label={d.releaseVersion}>{request.releaseInfo.version}</DetailItem>
                        )}
                        {request.releaseInfo?.releasedAt && (
                            <DetailItem label={d.releaseDate}>
                                {dayjs(request.releaseInfo.releasedAt).format(appConfig.formatter.dateTime)}
                            </DetailItem>
                        )}
                        {request.developmentNotes && (
                            <DetailText label={d.developmentNotes} value={request.developmentNotes} />
                        )}
                        {request.implementationNotes && (
                            <DetailText label={d.implementationNotes} value={request.implementationNotes} />
                        )}
                        {request.codeReviewNotes && (
                            <DetailText label={d.codeReviewNotes} value={request.codeReviewNotes} />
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
                            <DetailItem label={d.releaseAuthorizedAt}>
                                {dayjs(request.releaseApprovedAt).format(appConfig.formatter.dateTime)}
                            </DetailItem>
                        )}
                        {(request.releaseInfo?.version || request.releaseVersion) && (
                            <DetailItem label={d.releaseVersion}>
                                {request.releaseInfo?.version || request.releaseVersion}
                            </DetailItem>
                        )}
                        {(request.releaseInfo?.releasedAt || request.releasedAt) && (
                            <DetailItem label={d.releaseDate}>
                                {dayjs(request.releaseInfo?.releasedAt || request.releasedAt).format(
                                    appConfig.formatter.dateTime
                                )}
                            </DetailItem>
                        )}
                        {request.releasedBy && (
                            <DetailItem label={d.releasedBy}>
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
                            <DetailText label={d.releaseApprovalNotes} value={request.releaseApprovalNotes} />
                        )}
                        {(request.releaseInfo?.notes || request.releaseNotes) && (
                            <DetailText
                                label={d.releaseNotes}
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
