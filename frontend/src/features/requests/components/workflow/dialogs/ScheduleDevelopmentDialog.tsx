'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';
import { useUsers } from '@/features/admin/hooks/useAdmin';
import { Permission } from '@/modules/auth/enums/Permission';
import { UserRole } from '@/modules/auth/enums/UserRole';
import usePermission from '@/modules/auth/hooks/usePermission';

import { useRequestWorkflowActions } from '../../../hooks/useRequestWorkflowActions';
import type { DevelopmentPlanType } from '../../../types/Request';
import type { RequestDetails } from '../../../types/RequestDetails';
import type { WorkflowDialogProps } from './workflowDialog.types';

export default function ScheduleDevelopmentDialog({ request, onClose }: WorkflowDialogProps): JSX.Element {
    const { scheduleDevelopment } = useRequestWorkflowActions(request.id);
    const { hasPermission } = usePermission();
    const canReadUsers = hasPermission(Permission.USERS_READ);
    const { users } = useUsers({ isActive: true }, canReadUsers);
    const developers = users.filter((u) =>
        [UserRole.DEVELOPER, UserRole.ENGINEERING_MANAGER, UserRole.ADMIN].includes(u.role)
    );

    const detail = request as Partial<RequestDetails>;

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

    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        scheduleDevelopment.mutate(
                            {
                                developmentPlanType: planType,
                                ...(planType === 'SPRINT' && sprintName.trim() ? { sprintName: sprintName.trim() } : {}),
                                ...(assignedDeveloperId ? { assignedDeveloperId } : {}),
                                ...(targetStartDate ? { targetStartDate: new Date(targetStartDate).toISOString() } : {}),
                                ...(targetCompletionDate
                                    ? { targetCompletionDate: new Date(targetCompletionDate).toISOString() }
                                    : {}),
                                ...(developmentNotes.trim() ? { developmentNotes: developmentNotes.trim() } : {}),
                            },
                            { onSuccess: onClose }
                        );
                    }}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Schedule for Development</DialogTitle>
                        <DialogDescription>Place this request into a sprint or backlog and assign a developer.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex flex-col gap-1 font-medium">
                            Plan Type *
                            <select
                                value={planType}
                                onChange={(e) => setPlanType(e.target.value as DevelopmentPlanType)}
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                <option value="SPRINT">Sprint</option>
                                <option value="BACKLOG">Backlog</option>
                            </select>
                        </label>
                        {planType === 'SPRINT' && (
                            <label className="flex flex-col gap-1 font-medium">
                                Sprint Name *
                                <TextInput
                                    value={sprintName}
                                    onChange={(e) => setSprintName(e.target.value)}
                                    placeholder="e.g. Sprint 24"
                                    required
                                />
                            </label>
                        )}
                        {canReadUsers && (
                            <label className="flex flex-col gap-1 font-medium">
                                Assigned Developer
                                <select
                                    value={assignedDeveloperId}
                                    onChange={(e) => setAssignedDeveloperId(e.target.value)}
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    <option value="">Unassigned</option>
                                    {developers.map((dev) => (
                                        <option key={dev.id} value={dev.id}>
                                            {dev.name ? `${dev.name} (${dev.email})` : dev.email}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        )}
                        <div className="grid grid-cols-2 gap-3">
                            <label className="flex flex-col gap-1 font-medium">
                                Target Start Date
                                <TextInput
                                    type="date"
                                    value={targetStartDate}
                                    onChange={(e) => setTargetStartDate(e.target.value)}
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Target Completion Date
                                <TextInput
                                    type="date"
                                    value={targetCompletionDate}
                                    onChange={(e) => setTargetCompletionDate(e.target.value)}
                                />
                            </label>
                        </div>
                        <label className="flex flex-col gap-1 font-medium">
                            Development Notes
                            <textarea
                                rows={2}
                                value={developmentNotes}
                                onChange={(e) => setDevelopmentNotes(e.target.value)}
                                className="rounded-md border border-input bg-background p-2.5 text-sm"
                            />
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={scheduleDevelopment.isPending}>
                            {scheduleDevelopment.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Schedule Development
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
