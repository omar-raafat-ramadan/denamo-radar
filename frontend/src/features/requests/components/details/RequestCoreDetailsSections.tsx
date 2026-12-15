'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import { Bug, FileText, Sparkles } from 'lucide-react';

import UserChip from '@/components/ui/UserChip';
import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';

import type { RequestDetails } from '../../types/RequestDetails';
import { BusinessImpactBadge } from '../RequestBadges';

import { DetailItem, DetailText } from './RequestDetailFields';
import RequestDetailsSection from './RequestDetailsSection';

type RequestCoreDetailsSectionsProps = {
    request: RequestDetails;
};

export default function RequestCoreDetailsSections({ request }: RequestCoreDetailsSectionsProps): JSX.Element {
    const { t } = useLocale();
    const d = t.details;
    const moduleDisplay =
        request.gearModule?.isOther && request.gearModuleOther
            ? `${request.gearModule.name} (${request.gearModuleOther})`
            : (request.gearModule?.name ?? '—');

    const affectedDeptDisplay = [
        ...request.affectedDepartments,
        ...(request.affectedDepartmentsOther ? [request.affectedDepartmentsOther] : []),
    ].join(', ');

    return (
        <>
            <RequestDetailsSection title={d.generalInformation} icon={FileText}>
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <DetailItem label={t.common.requester}>
                        <UserChip name={request.requester.name || request.requester.email} />
                    </DetailItem>
                    <DetailItem label={t.form.departmentLabel}>{request.department.name}</DetailItem>
                    <DetailItem label={d.gearModule}>{moduleDisplay}</DetailItem>
                    <DetailItem label={t.common.businessImpact}>
                        <BusinessImpactBadge impact={request.businessImpact} />
                    </DetailItem>
                    <DetailItem label={d.approvingHod}>
                        {request.approvingHod ? request.approvingHod.name || request.approvingHod.email : '—'}
                    </DetailItem>
                    {request.relatedRecordId && (
                        <DetailItem label={d.relatedRecord}>{request.relatedRecordId}</DetailItem>
                    )}
                    {request.additionalNotes && <DetailText label={d.additionalNotes} value={request.additionalNotes} />}
                </dl>
            </RequestDetailsSection>

            {request.type === 'DEFECT' ? (
                <RequestDetailsSection title={d.defectDetails} icon={Bug}>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {request.affectedScreen && (
                            <DetailItem label={d.affectedScreen}>{request.affectedScreen}</DetailItem>
                        )}
                        {request.issueFrequency && <DetailItem label={d.frequency}>{request.issueFrequency}</DetailItem>}
                        {request.whoIsAffected && (
                            <DetailItem label={d.whoIsAffected}>{request.whoIsAffected}</DetailItem>
                        )}
                        {request.deviceBrowser && (
                            <DetailItem label={d.deviceBrowser}>{request.deviceBrowser}</DetailItem>
                        )}
                        {request.workaroundAvailable !== null && (
                            <DetailItem label={d.workaroundAvailable}>
                                {request.workaroundAvailable ? t.common.yes : t.common.no}
                            </DetailItem>
                        )}
                        {request.workaroundDescription && (
                            <DetailText label={d.workaroundDescription} value={request.workaroundDescription} />
                        )}
                        {request.stepsToReproduce && (
                            <DetailText label={d.stepsToReproduce} value={request.stepsToReproduce} />
                        )}
                        {request.actualResult && <DetailText label={d.actualResult} value={request.actualResult} />}
                        {request.expectedResult && (
                            <DetailText label={d.expectedResult} value={request.expectedResult} />
                        )}
                    </dl>
                </RequestDetailsSection>
            ) : (
                <RequestDetailsSection title={d.featureDetails} icon={Sparkles}>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {affectedDeptDisplay && (
                            <DetailItem label={d.affectedDepartments}>{affectedDeptDisplay}</DetailItem>
                        )}
                        {request.preferredDeliveryDate && (
                            <DetailItem label={d.preferredDelivery}>
                                {dayjs(request.preferredDeliveryDate).format(appConfig.formatter.date)}
                            </DetailItem>
                        )}
                        {request.businessDeadlineReason && (
                            <DetailText label={d.deadlineReason} value={request.businessDeadlineReason} />
                        )}
                        {request.currentProcessPainPoint && (
                            <DetailText label={d.painPoint} value={request.currentProcessPainPoint} />
                        )}
                        {request.requestedFunctionality && (
                            <DetailText label={d.requestedFunctionality} value={request.requestedFunctionality} />
                        )}
                        {request.expectedBusinessOutcome && (
                            <DetailText label={d.expectedOutcome} value={request.expectedBusinessOutcome} />
                        )}
                    </dl>
                </RequestDetailsSection>
            )}
        </>
    );
}
