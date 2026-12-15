'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';
import { useLocale } from '@/i18n/LocaleProvider';
import { useUsers } from '@/features/admin/hooks/useAdmin';
import { Permission } from '@/modules/auth/enums/Permission';
import { UserRole } from '@/modules/auth/enums/UserRole';
import usePermission from '@/modules/auth/hooks/usePermission';

import type { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { DevelopmentPlanType, Request } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';

import {
    NATIVE_SELECT_CLASS,
    NATIVE_TEXTAREA_CLASS,
    WorkflowField,
    WorkflowFormDialog,
} from './WorkflowDialogPrimitives';

type ScheduleDevelopmentDialogProps = {
    request: Request | RequestDetails;
    action: ReturnType<typeof useRequestWorkflowActions>['scheduleDevelopment'];
    onClose: () => void;
};

export default function ScheduleDevelopmentDialog({
    request,
    action,
    onClose,
}: ScheduleDevelopmentDialogProps): JSX.Element {
    const { t } = useLocale();
    const d = t.dialogs;
    const detail = request as Partial<RequestDetails>;
    const { hasPermission } = usePermission();
    const canReadUsers = hasPermission(Permission.USERS_READ);
    const { users } = useUsers({ isActive: true }, canReadUsers);
    const developers = users.filter((u) =>
        [UserRole.DEVELOPER, UserRole.ENGINEERING_MANAGER, UserRole.ADMIN].includes(u.role)
    );

    const [planType, setPlanType] = useState<DevelopmentPlanType>(request.developmentPlanType ?? 'SPRINT');
    const [sprintName, setSprintName] = useState(request.sprintName ?? '');
    const [assignedDeveloperId, setAssignedDeveloperId] = useState(
        detail.assignedDeveloperId ?? request.assignedDeveloper?.id ?? ''
    );
    const [targetStartDate, setTargetStartDate] = useState(
        detail.targetStartDate ? detail.targetStartDate.slice(0, 10) : ''
    );
    const [targetCompletionDate, setTargetCompletionDate] = useState(
        detail.targetCompletionDate ? detail.targetCompletionDate.slice(0, 10) : ''
    );
    const [developmentNotes, setDevelopmentNotes] = useState(detail.developmentNotes ?? '');

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        action.mutate(
            {
                developmentPlanType: planType,
                ...(planType === 'SPRINT' && sprintName.trim() ? { sprintName: sprintName.trim() } : {}),
                ...(assignedDeveloperId ? { assignedDeveloperId } : {}),
                ...(targetStartDate ? { targetStartDate: new Date(targetStartDate).toISOString() } : {}),
                ...(targetCompletionDate ? { targetCompletionDate: new Date(targetCompletionDate).toISOString() } : {}),
                ...(developmentNotes.trim() ? { developmentNotes: developmentNotes.trim() } : {}),
            },
            { onSuccess: onClose }
        );
    }

    return (
        <WorkflowFormDialog
            open
            onClose={onClose}
            size="lg"
            title={d.scheduleTitle}
            description={d.scheduleDesc}
            onSubmit={handleSubmit}
            submitLabel={d.scheduleSubmit}
            isPending={action.isPending}
        >
            <WorkflowField label={d.planType}>
                <select
                    value={planType}
                    onChange={(e) => setPlanType(e.target.value as DevelopmentPlanType)}
                    className={NATIVE_SELECT_CLASS}
                >
                    <option value="SPRINT">{d.sprint}</option>
                    <option value="BACKLOG">{d.backlog}</option>
                </select>
            </WorkflowField>
            {planType === 'SPRINT' && (
                <WorkflowField label={d.sprintName}>
                    <TextInput
                        value={sprintName}
                        onChange={(e) => setSprintName(e.target.value)}
                        placeholder={d.sprintPlaceholder}
                        required
                    />
                </WorkflowField>
            )}
            {canReadUsers && (
                <WorkflowField label={d.assignedDeveloper}>
                    <select
                        value={assignedDeveloperId}
                        onChange={(e) => setAssignedDeveloperId(e.target.value)}
                        className={NATIVE_SELECT_CLASS}
                    >
                        <option value="">{d.unassigned}</option>
                        {developers.map((dev) => (
                            <option key={dev.id} value={dev.id}>
                                {dev.name ? `${dev.name} (${dev.email})` : dev.email}
                            </option>
                        ))}
                    </select>
                </WorkflowField>
            )}
            <div className="grid grid-cols-2 gap-3">
                <WorkflowField label={d.targetStart}>
                    <TextInput
                        type="date"
                        value={targetStartDate}
                        onChange={(e) => setTargetStartDate(e.target.value)}
                    />
                </WorkflowField>
                <WorkflowField label={d.targetCompletion}>
                    <TextInput
                        type="date"
                        value={targetCompletionDate}
                        onChange={(e) => setTargetCompletionDate(e.target.value)}
                    />
                </WorkflowField>
            </div>
            <WorkflowField label={d.developmentNotes}>
                <textarea
                    rows={2}
                    value={developmentNotes}
                    onChange={(e) => setDevelopmentNotes(e.target.value)}
                    className={NATIVE_TEXTAREA_CLASS}
                />
            </WorkflowField>
        </WorkflowFormDialog>
    );
}
