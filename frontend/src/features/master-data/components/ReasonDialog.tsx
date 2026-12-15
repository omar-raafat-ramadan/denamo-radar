'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';

import { useCreateReason, useUpdateReason } from '../hooks/useMasterData';
import type { ReasonItem, ReasonType, ReasonTypeMetadata } from '../types/MasterData';

const FALLBACK_REASON_TYPES: ReasonTypeMetadata[] = [
    { value: 'HOD_REJECTION', label: 'HOD Rejection', owner: 'HOD' },
    { value: 'FEATURE_DECLINE', label: 'Feature Decline', owner: 'Product' },
    { value: 'DEFECT_DECLINE', label: 'Defect Decline', owner: 'QA' },
];

type ReasonDialogProps = {
    editingReason: ReasonItem | null;
    defaultType: ReasonType;
    reasonTypes: ReasonTypeMetadata[];
    onClose: () => void;
};

export default function ReasonDialog({
    editingReason,
    defaultType,
    reasonTypes,
    onClose,
}: ReasonDialogProps): JSX.Element {
    const createReason = useCreateReason();
    const updateReason = useUpdateReason();

    const [label, setLabel] = useState(editingReason?.label ?? '');
    const [type, setType] = useState<ReasonType>(editingReason?.type ?? defaultType);

    const isPending = createReason.isPending || updateReason.isPending;
    const typeOptions = reasonTypes.length > 0 ? reasonTypes : FALLBACK_REASON_TYPES;

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        const trimmed = label.trim();
        if (trimmed.length < 2) return;

        if (editingReason) {
            updateReason.mutate(
                { id: editingReason.id, body: { label: trimmed, type } },
                { onSuccess: onClose }
            );
        } else {
            createReason.mutate({ label: trimmed, type }, { onSuccess: onClose });
        }
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <DialogHeader>
                        <DialogTitle>{editingReason ? 'Edit Decision Reason' : 'Add Decision Reason'}</DialogTitle>
                        <DialogDescription>
                            Specify the reason label and which decision workflow owns it.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3">
                        <label className="flex flex-col gap-1.5 text-sm font-medium">
                            Reason Label
                            <TextInput
                                value={label}
                                onChange={(e) => setLabel(e.target.value)}
                                placeholder="e.g. Not aligned with business priorities"
                                required
                                minLength={2}
                                maxLength={200}
                            />
                        </label>
                        <label className="flex flex-col gap-1.5 text-sm font-medium">
                            Decision Type
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value as ReasonType)}
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                            >
                                {typeOptions.map((rt) => (
                                    <option key={rt.value} value={rt.value}>
                                        {rt.label} ({rt.owner})
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending}>
                            {isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Save
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
