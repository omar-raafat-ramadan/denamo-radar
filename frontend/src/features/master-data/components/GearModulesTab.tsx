'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Boxes, CircleAlert, Pencil, Plus, RotateCw } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import StateView from '@/components/ui/StateView';
import StatusBadge from '@/components/ui/StatusBadge';
import TableBody from '@/components/ui/Table/components/TableBody';
import TableCell from '@/components/ui/Table/components/TableCell';
import TableHead from '@/components/ui/Table/components/TableHead';
import TableHeader from '@/components/ui/Table/components/TableHeader';
import TableRoot from '@/components/ui/Table/components/TableRoot';
import TableRow from '@/components/ui/Table/components/TableRow';
import TableSkeleton from '@/components/ui/TableSkeleton';

import { useGearModules, useUpdateGearModule } from '../hooks/useMasterData';
import type { GearModuleItem } from '../types/MasterData';

import GearModuleDialog from './GearModuleDialog';

type GearModulesTabProps = {
    canManage: boolean;
};

export default function GearModulesTab({ canManage }: GearModulesTabProps): JSX.Element {
    const { gearModules, isLoading, isError, refetch } = useGearModules(true);
    const updateModule = useUpdateGearModule();
    const [dialogState, setDialogState] = useState<{ open: boolean; editing: GearModuleItem | null }>({
        open: false,
        editing: null,
    });

    return (
        <>
            <section className="overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                    <div>
                        <h2 className="text-sm font-bold">Gear Modules</h2>
                        <p className="text-xs text-muted-foreground">
                            Modules selectable when submitting defect or feature requests.
                        </p>
                    </div>
                    {canManage && (
                        <Button size="sm" onClick={() => setDialogState({ open: true, editing: null })}>
                            <Plus className="size-4" /> Add Module
                        </Button>
                    )}
                </div>

                {isLoading ? (
                    <TableSkeleton rows={5} />
                ) : isError ? (
                    <StateView
                        variant="destructive"
                        icon={<CircleAlert />}
                        title="Couldn't load Gear modules"
                        description="Please try again."
                        action={
                            <Button variant="outline" onClick={refetch}>
                                <RotateCw className="size-4" /> Try again
                            </Button>
                        }
                    />
                ) : gearModules.length === 0 ? (
                    <StateView
                        icon={<Boxes />}
                        title="No Gear modules"
                        description="Add your first Gear module to get started."
                    />
                ) : (
                    <div className="overflow-x-auto">
                        <TableRoot>
                            <TableHeader className="bg-muted/40">
                                <TableRow className="hover:bg-transparent">
                                    <TableHead>Name</TableHead>
                                    <TableHead>Order</TableHead>
                                    <TableHead>Requires Specification</TableHead>
                                    <TableHead>Status</TableHead>
                                    {canManage && <TableHead className="text-end">Actions</TableHead>}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {gearModules.map((mod) => (
                                    <TableRow key={mod.id}>
                                        <TableCell className="font-medium">{mod.name}</TableCell>
                                        <TableCell className="tabular-nums text-muted-foreground">
                                            {mod.sortOrder}
                                        </TableCell>
                                        <TableCell>{mod.isOther ? 'Yes (Other)' : 'No'}</TableCell>
                                        <TableCell>
                                            <StatusBadge tone={mod.isActive ? 'green' : 'neutral'}>
                                                {mod.isActive ? 'Active' : 'Inactive'}
                                            </StatusBadge>
                                        </TableCell>
                                        {canManage && (
                                            <TableCell>
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => setDialogState({ open: true, editing: mod })}
                                                    >
                                                        <Pencil className="size-3.5" /> Edit
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        disabled={updateModule.isPending}
                                                        onClick={() =>
                                                            updateModule.mutate({
                                                                id: mod.id,
                                                                body: { isActive: !mod.isActive },
                                                            })
                                                        }
                                                    >
                                                        {mod.isActive ? 'Deactivate' : 'Activate'}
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
                <GearModuleDialog
                    editingModule={dialogState.editing}
                    defaultSortOrder={gearModules.length + 1}
                    onClose={() => setDialogState({ open: false, editing: null })}
                />
            )}
        </>
    );
}
