'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import TextInput from '@/components/ui/TextInput';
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
            title="Schedule for Development"
            description="Place this request into a sprint or backlog and assign a developer."
            onSubmit={handleSubmit}
            submitLabel="Schedule Development"
            isPending={action.isPending}
        >
            <WorkflowField label="Plan Type *">
                <select
                    value={planType}
                    onChange={(e) => setPlanType(e.target.value as DevelopmentPlanType)}
                    className={NATIVE_SELECT_CLASS}
                >
                    <option value="SPRINT">Sprint</option>
                    <option value="BACKLOG">Backlog</option>
                </select>
            </WorkflowField>
            {planType === 'SPRINT' && (
                <WorkflowField label="Sprint Name *">
                    <TextInput
                        value={sprintName}
                        onChange={(e) => setSprintName(e.target.value)}
                        placeholder="e.g. Sprint 24"
                        required
                    />
                </WorkflowField>
            )}
            {canReadUsers && (
                <WorkflowField label="Assigned Developer">
                    <select
                        value={assignedDeveloperId}
                        onChange={(e) => setAssignedDeveloperId(e.target.value)}
                        className={NATIVE_SELECT_CLASS}
                    >
                        <option value="">Unassigned</option>
                        {developers.map((dev) => (
                            <option key={dev.id} value={dev.id}>
                                {dev.name ? `${dev.name} (${dev.email})` : dev.email}
                            </option>
                        ))}
                    </select>
                </WorkflowField>
            )}
            <div className="grid grid-cols-2 gap-3">
                <WorkflowField label="Target Start Date">
                    <TextInput
                        type="date"
                        value={targetStartDate}
                        onChange={(e) => setTargetStartDate(e.target.value)}
                    />
                </WorkflowField>
                <WorkflowField label="Target Completion Date">
                    <TextInput
                        type="date"
                        value={targetCompletionDate}
                        onChange={(e) => setTargetCompletionDate(e.target.value)}
                    />
                </WorkflowField>
            </div>
            <WorkflowField label="Development Notes">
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
