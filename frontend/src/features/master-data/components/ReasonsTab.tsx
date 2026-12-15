'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { CircleAlert, MessageSquareWarning, Pencil, Plus, RotateCw } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import FilterSelect from '@/components/ui/FilterSelect';
import StateView from '@/components/ui/StateView';
import StatusBadge from '@/components/ui/StatusBadge';
import TableBody from '@/components/ui/Table/components/TableBody';
import TableCell from '@/components/ui/Table/components/TableCell';
import TableHead from '@/components/ui/Table/components/TableHead';
import TableHeader from '@/components/ui/Table/components/TableHeader';
import TableRoot from '@/components/ui/Table/components/TableRoot';
import TableRow from '@/components/ui/Table/components/TableRow';
import TableSkeleton from '@/components/ui/TableSkeleton';

import { useReasons, useReasonTypes, useUpdateReason } from '../hooks/useMasterData';
import type { ReasonItem, ReasonType } from '../types/MasterData';

import ReasonDialog from './ReasonDialog';

type ReasonsTabProps = {
    canManage: boolean;
};

export default function ReasonsTab({ canManage }: ReasonsTabProps): JSX.Element {
    const [reasonTypeFilter, setReasonTypeFilter] = useState<ReasonType | null>(null);
    const { reasons, isLoading, isError, refetch } = useReasons({
        type: reasonTypeFilter ?? undefined,
        includeInactive: true,
    });
    const { reasonTypes } = useReasonTypes();
    const updateReason = useUpdateReason();

    const [dialogState, setDialogState] = useState<{ open: boolean; editing: ReasonItem | null }>({
        open: false,
        editing: null,
    });

    const reasonTypeOptions = reasonTypes.map((rt) => ({ value: rt.value, label: `${rt.label} (${rt.owner})` }));
    const reasonTypeLabelMap = Object.fromEntries(reasonTypes.map((rt) => [rt.value, `${rt.label} · ${rt.owner}`]));

    return (
        <>
            <section className="overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                    <div className="flex flex-wrap items-center gap-3">
                        <div>
                            <h2 className="text-sm font-bold">Decision Reasons</h2>
                            <p className="text-xs text-muted-foreground">
                                Standardized reasons for HOD rejections and triage declines.
                            </p>
                        </div>
                        <div className="w-56">
                            <FilterSelect
                                label="Type"
                                allLabel="All reason types"
                                value={reasonTypeFilter}
                                options={reasonTypeOptions}
                                onChange={(val) => setReasonTypeFilter((val as ReasonType) ?? null)}
                            />
                        </div>
                    </div>
                    {canManage && (
                        <Button size="sm" onClick={() => setDialogState({ open: true, editing: null })}>
                            <Plus className="size-4" /> Add Reason
                        </Button>
                    )}
                </div>

                {isLoading ? (
                    <TableSkeleton rows={5} />
                ) : isError ? (
                    <StateView
                        variant="destructive"
                        icon={<CircleAlert />}
                        title="Couldn't load reasons"
                        description="Please try again."
                        action={
                            <Button variant="outline" onClick={refetch}>
                                <RotateCw className="size-4" /> Try again
                            </Button>
                        }
                    />
                ) : reasons.length === 0 ? (
                    <StateView
                        icon={<MessageSquareWarning />}
                        title="No reasons found"
                        description="No decision reasons match your filter."
                    />
                ) : (
                    <div className="overflow-x-auto">
                        <TableRoot>
                            <TableHeader className="bg-muted/40">
                                <TableRow className="hover:bg-transparent">
                                    <TableHead>Reason Label</TableHead>
                                    <TableHead>Decision Type</TableHead>
                                    <TableHead>Status</TableHead>
                                    {canManage && <TableHead className="text-end">Actions</TableHead>}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reasons.map((reason) => (
                                    <TableRow key={reason.id}>
                                        <TableCell className="font-medium">{reason.label}</TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {reasonTypeLabelMap[reason.type] ?? reason.type}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge tone={reason.isActive ? 'green' : 'neutral'}>
                                                {reason.isActive ? 'Active' : 'Inactive'}
                                            </StatusBadge>
                                        </TableCell>
                                        {canManage && (
                                            <TableCell>
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => setDialogState({ open: true, editing: reason })}
                                                    >
                                                        <Pencil className="size-3.5" /> Edit
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        disabled={updateReason.isPending}
                                                        onClick={() =>
                                                            updateReason.mutate({
                                                                id: reason.id,
                                                                body: { isActive: !reason.isActive },
                                                            })
                                                        }
                                                    >
                                                        {reason.isActive ? 'Deactivate' : 'Activate'}
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        )}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </TableRoot>
                    </div>
                )}
            </section>

            {dialogState.open && (
                <ReasonDialog
                    editingReason={dialogState.editing}
                    defaultType={reasonTypeFilter ?? 'HOD_REJECTION'}
                    reasonTypes={reasonTypes}
                    onClose={() => setDialogState({ open: false, editing: null })}
                />
            )}
        </>
    );
}
