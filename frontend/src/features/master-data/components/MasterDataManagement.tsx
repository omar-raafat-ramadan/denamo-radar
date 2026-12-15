'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Boxes, CircleAlert, Loader2Icon, MessageSquareWarning, Pencil, Plus, RotateCw } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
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
import TextInput from '@/components/ui/TextInput';
import { cn } from '@/components/utils';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import {
    useCreateGearModule,
    useCreateReason,
    useGearModules,
    useReasons,
    useReasonTypes,
    useUpdateGearModule,
    useUpdateReason,
} from '../hooks/useMasterData';
import type { GearModuleItem, ReasonItem, ReasonType } from '../types/MasterData';

export default function MasterDataManagement(): JSX.Element {
    const { hasPermission } = usePermission();
    const canManage = hasPermission(Permission.MASTER_DATA_MANAGE);
    const [activeTab, setActiveTab] = useState<'gear-modules' | 'reasons'>('gear-modules');

    // Gear Modules state
    const { gearModules, isLoading: isLoadingModules, isError: isModulesError, refetch: refetchModules } = useGearModules(true);
    const createModule = useCreateGearModule();
    const updateModule = useUpdateGearModule();
    const [moduleDialogOpen, setModuleDialogOpen] = useState(false);
    const [editingModule, setEditingModule] = useState<GearModuleItem | null>(null);
    const [moduleName, setModuleName] = useState('');
    const [moduleSortOrder, setModuleSortOrder] = useState('0');
    const [moduleIsOther, setModuleIsOther] = useState(false);

    // Reasons state
    const [reasonTypeFilter, setReasonTypeFilter] = useState<ReasonType | null>(null);
    const { reasons, isLoading: isLoadingReasons, isError: isReasonsError, refetch: refetchReasons } = useReasons({
        type: reasonTypeFilter ?? undefined,
        includeInactive: true,
    });
    const { reasonTypes } = useReasonTypes();
    const createReason = useCreateReason();
    const updateReason = useUpdateReason();
    const [reasonDialogOpen, setReasonDialogOpen] = useState(false);
    const [editingReason, setEditingReason] = useState<ReasonItem | null>(null);
    const [reasonLabel, setReasonLabel] = useState('');
    const [reasonType, setReasonType] = useState<ReasonType>('HOD_REJECTION');

    const reasonTypeOptions = reasonTypes.map((rt) => ({ value: rt.value, label: `${rt.label} (${rt.owner})` }));

    function openCreateModule(): void {
        setEditingModule(null);
        setModuleName('');
        setModuleSortOrder(String(gearModules.length + 1));
        setModuleIsOther(false);
        setModuleDialogOpen(true);
    }

    function openEditModule(item: GearModuleItem): void {
        setEditingModule(item);
        setModuleName(item.name);
        setModuleSortOrder(String(item.sortOrder));
        setModuleIsOther(item.isOther);
        setModuleDialogOpen(true);
    }

    function handleSaveModule(e: React.FormEvent): void {
        e.preventDefault();
        const trimmed = moduleName.trim();
        if (trimmed.length < 2) return;
        const sortOrder = Math.max(0, Number.parseInt(moduleSortOrder, 10) || 0);

        if (editingModule) {
            updateModule.mutate(
                { id: editingModule.id, body: { name: trimmed, sortOrder, isOther: moduleIsOther } },
                { onSuccess: () => setModuleDialogOpen(false) }
            );
        } else {
            createModule.mutate(
                { name: trimmed, sortOrder, isOther: moduleIsOther },
                { onSuccess: () => setModuleDialogOpen(false) }
            );
        }
    }

    function openCreateReason(): void {
        setEditingReason(null);
        setReasonLabel('');
        setReasonType(reasonTypeFilter ?? 'HOD_REJECTION');
        setReasonDialogOpen(true);
    }

    function openEditReason(item: ReasonItem): void {
        setEditingReason(item);
        setReasonLabel(item.label);
        setReasonType(item.type);
        setReasonDialogOpen(true);
    }

    function handleSaveReason(e: React.FormEvent): void {
        e.preventDefault();
        const trimmed = reasonLabel.trim();
        if (trimmed.length < 2) return;

        if (editingReason) {
            updateReason.mutate(
                { id: editingReason.id, body: { label: trimmed, type: reasonType } },
                { onSuccess: () => setReasonDialogOpen(false) }
            );
        } else {
            createReason.mutate(
                { label: trimmed, type: reasonType },
                { onSuccess: () => setReasonDialogOpen(false) }
            );
        }
    }

    const reasonTypeLabelMap = Object.fromEntries(reasonTypes.map((rt) => [rt.value, `${rt.label} · ${rt.owner}`]));

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Master Data</h1>
                <p className="text-sm text-pretty text-muted-foreground">
                    Configure Gear modules and rejection/decline reasons used across request forms and workflows.
                </p>
            </header>

            <div className="flex flex-col gap-4">
                <div className="flex w-fit gap-2 rounded-lg bg-muted p-1">
                    <button
                        type="button"
                        onClick={() => setActiveTab('gear-modules')}
                        className={cn(
                            'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                            activeTab === 'gear-modules'
                                ? 'bg-background text-foreground shadow-xs'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <Boxes className="size-4" /> Gear Modules
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('reasons')}
                        className={cn(
                            'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                            activeTab === 'reasons'
                                ? 'bg-background text-foreground shadow-xs'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <MessageSquareWarning className="size-4" /> Decision Reasons
                    </button>
                </div>

                {activeTab === 'gear-modules' && (
                    <section className="overflow-hidden rounded-xl border bg-card shadow-xs">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                            <div>
                                <h2 className="text-sm font-bold">Gear Modules</h2>
                                <p className="text-xs text-muted-foreground">Modules selectable when submitting defect or feature requests.</p>
                            </div>
                            {canManage && (
                                <Button size="sm" onClick={openCreateModule}>
                                    <Plus className="size-4" /> Add Module
                                </Button>
                            )}
                        </div>

                        {isLoadingModules ? (
                            <TableSkeleton rows={5} />
                        ) : isModulesError ? (
                            <StateView
                                variant="destructive"
                                icon={<CircleAlert />}
                                title="Couldn't load Gear modules"
                                description="Please try again."
                                action={
                                    <Button variant="outline" onClick={refetchModules}>
                                        <RotateCw className="size-4" /> Try again
                                    </Button>
                                }
                            />
                        ) : gearModules.length === 0 ? (
                            <StateView icon={<Boxes />} title="No Gear modules" description="Add your first Gear module to get started." />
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
                                                <TableCell className="tabular-nums text-muted-foreground">{mod.sortOrder}</TableCell>
                                                <TableCell>{mod.isOther ? 'Yes (Other)' : 'No'}</TableCell>
                                                <TableCell>
                                                    <StatusBadge tone={mod.isActive ? 'green' : 'neutral'}>
                                                        {mod.isActive ? 'Active' : 'Inactive'}
                                                    </StatusBadge>
                                                </TableCell>
                                                {canManage && (
                                                    <TableCell>
                                                        <div className="flex items-center justify-end gap-2">
                                                            <Button variant="ghost" size="sm" onClick={() => openEditModule(mod)}>
                                                                <Pencil className="size-3.5" /> Edit
                                                            </Button>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                disabled={updateModule.isPending}
                                                                onClick={() => updateModule.mutate({ id: mod.id, body: { isActive: !mod.isActive } })}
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
                )}

                {activeTab === 'reasons' && (
                    <section className="overflow-hidden rounded-xl border bg-card shadow-xs">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                            <div className="flex flex-wrap items-center gap-3">
                                <div>
                                    <h2 className="text-sm font-bold">Decision Reasons</h2>
                                    <p className="text-xs text-muted-foreground">Standardized reasons for HOD rejections and triage declines.</p>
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
                                <Button size="sm" onClick={openCreateReason}>
                                    <Plus className="size-4" /> Add Reason
                                </Button>
                            )}
                        </div>

                        {isLoadingReasons ? (
                            <TableSkeleton rows={5} />
                        ) : isReasonsError ? (
                            <StateView
                                variant="destructive"
                                icon={<CircleAlert />}
                                title="Couldn't load reasons"
                                description="Please try again."
                                action={
                                    <Button variant="outline" onClick={refetchReasons}>
                                        <RotateCw className="size-4" /> Try again
                                    </Button>
                                }
                            />
                        ) : reasons.length === 0 ? (
                            <StateView icon={<MessageSquareWarning />} title="No reasons found" description="No decision reasons match your filter." />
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
                                                            <Button variant="ghost" size="sm" onClick={() => openEditReason(reason)}>
                                                                <Pencil className="size-3.5" /> Edit
                                                            </Button>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                disabled={updateReason.isPending}
                                                                onClick={() => updateReason.mutate({ id: reason.id, body: { isActive: !reason.isActive } })}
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
                )}
            </div>

            {/* Gear Module Dialog */}
            <Dialog open={moduleDialogOpen} onOpenChange={setModuleDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <form onSubmit={handleSaveModule} className="flex flex-col gap-4">
                        <DialogHeader>
                            <DialogTitle>{editingModule ? 'Edit Gear Module' : 'Add Gear Module'}</DialogTitle>
                            <DialogDescription>Configure how this module appears in request forms.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3">
                            <label className="flex flex-col gap-1.5 text-sm font-medium">
                                Module Name
                                <TextInput
                                    value={moduleName}
                                    onChange={(e) => setModuleName(e.target.value)}
                                    placeholder="e.g. Sales & Customers"
                                    required
                                    minLength={2}
                                    maxLength={100}
                                />
                            </label>
                            <label className="flex flex-col gap-1.5 text-sm font-medium">
                                Sort Order
                                <TextInput
                                    type="number"
                                    min={0}
                                    value={moduleSortOrder}
                                    onChange={(e) => setModuleSortOrder(e.target.value)}
                                />
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={moduleIsOther}
                                    onChange={(e) => setModuleIsOther(e.target.checked)}
                                    className="size-4 rounded border-input"
                                />
                                Requires custom &ldquo;Other&rdquo; specification text
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setModuleDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={createModule.isPending || updateModule.isPending}>
                                {(createModule.isPending || updateModule.isPending) && <Loader2Icon className="size-4 animate-spin" />}
                                Save
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Reason Dialog */}
            <Dialog open={reasonDialogOpen} onOpenChange={setReasonDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <form onSubmit={handleSaveReason} className="flex flex-col gap-4">
                        <DialogHeader>
                            <DialogTitle>{editingReason ? 'Edit Decision Reason' : 'Add Decision Reason'}</DialogTitle>
                            <DialogDescription>Specify the reason label and which decision workflow owns it.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3">
                            <label className="flex flex-col gap-1.5 text-sm font-medium">
                                Reason Label
                                <TextInput
                                    value={reasonLabel}
                                    onChange={(e) => setReasonLabel(e.target.value)}
                                    placeholder="e.g. Not aligned with business priorities"
                                    required
                                    minLength={2}
                                    maxLength={200}
                                />
                            </label>
                            <label className="flex flex-col gap-1.5 text-sm font-medium">
                                Decision Type
                                <select
                                    value={reasonType}
                                    onChange={(e) => setReasonType(e.target.value as ReasonType)}
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    {(reasonTypes.length > 0
                                        ? reasonTypes
                                        : [
                                              { value: 'HOD_REJECTION' as ReasonType, label: 'HOD Rejection', owner: 'HOD' },
                                              { value: 'FEATURE_DECLINE' as ReasonType, label: 'Feature Decline', owner: 'Product' },
                                              { value: 'DEFECT_DECLINE' as ReasonType, label: 'Defect Decline', owner: 'QA' },
                                          ]
                                    ).map((rt) => (
                                        <option key={rt.value} value={rt.value}>
                                            {rt.label} ({rt.owner})
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setReasonDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={createReason.isPending || updateReason.isPending}>
                                {(createReason.isPending || updateReason.isPending) && <Loader2Icon className="size-4 animate-spin" />}
                                Save
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
