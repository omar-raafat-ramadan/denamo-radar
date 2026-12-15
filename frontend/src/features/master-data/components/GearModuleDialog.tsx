'use client';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';
import { useLocale } from '@/i18n/LocaleProvider';

import { useCreateGearModule, useUpdateGearModule } from '../hooks/useMasterData';
import type { GearModuleItem } from '../types/MasterData';

type GearModuleDialogProps = {
    editingModule: GearModuleItem | null;
    defaultSortOrder: number;
    onClose: () => void;
};

export default function GearModuleDialog({
    editingModule,
    defaultSortOrder,
    onClose,
}: GearModuleDialogProps): JSX.Element {
    const { t } = useLocale();
    const createModule = useCreateGearModule();
    const updateModule = useUpdateGearModule();

    const [name, setName] = useState(editingModule?.name ?? '');
    const [sortOrderInput, setSortOrderInput] = useState(
        String(editingModule ? editingModule.sortOrder : defaultSortOrder)
    );
    const [isOther, setIsOther] = useState(editingModule?.isOther ?? false);

    const isPending = createModule.isPending || updateModule.isPending;

    function handleSubmit(e: FormEvent): void {
        e.preventDefault();
        const trimmed = name.trim();
        if (trimmed.length < 2) return;
        const sortOrder = Math.max(0, Number.parseInt(sortOrderInput, 10) || 0);

        if (editingModule) {
            updateModule.mutate(
                { id: editingModule.id, body: { name: trimmed, sortOrder, isOther } },
                { onSuccess: onClose }
            );
        } else {
            createModule.mutate({ name: trimmed, sortOrder, isOther }, { onSuccess: onClose });
        }
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <DialogHeader>
                        <DialogTitle>{editingModule ? t.pages.editModule : t.pages.addModule}</DialogTitle>
                        <DialogDescription>{t.pages.moduleFormDesc}</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3">
                        <label className="flex flex-col gap-1.5 text-sm font-medium">
                            {t.pages.moduleName}
                            <TextInput
                                value={name}
                                onChange={(e) => setName(e.target.value)}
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
                                value={sortOrderInput}
                                onChange={(e) => setSortOrderInput(e.target.value)}
                            />
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={isOther}
                                onChange={(e) => setIsOther(e.target.checked)}
                                className="size-4 rounded border-input"
                            />
                            Requires custom &ldquo;Other&rdquo; specification text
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
