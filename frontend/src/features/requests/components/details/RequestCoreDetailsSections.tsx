'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import { Bug, FileText, Sparkles } from 'lucide-react';

import UserChip from '@/components/ui/UserChip';
import { appConfig } from '@/config/appConfig';

import type { RequestDetails } from '../../types/RequestDetails';
import { BusinessImpactBadge } from '../RequestBadges';

import { DetailItem, DetailText } from './RequestDetailFields';
import RequestDetailsSection from './RequestDetailsSection';

type RequestCoreDetailsSectionsProps = {
    request: RequestDetails;
};

export default function RequestCoreDetailsSections({ request }: RequestCoreDetailsSectionsProps): JSX.Element {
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
            <RequestDetailsSection title="General Information" icon={FileText}>
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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

            {request.type === 'DEFECT' ? (
                <RequestDetailsSection title="Defect Details" icon={Bug}>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {request.affectedScreen && (
                            <DetailItem label="Affected Screen">{request.affectedScreen}</DetailItem>
                        )}
                        {request.issueFrequency && <DetailItem label="Frequency">{request.issueFrequency}</DetailItem>}
                        {request.whoIsAffected && (
                            <DetailItem label="Who Is Affected">{request.whoIsAffected}</DetailItem>
                        )}
                        {request.deviceBrowser && (
                            <DetailItem label="Device / Browser">{request.deviceBrowser}</DetailItem>
                        )}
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
                        {request.expectedResult && (
                            <DetailText label="Expected Result" value={request.expectedResult} />
                        )}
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
        </>
    );
}
