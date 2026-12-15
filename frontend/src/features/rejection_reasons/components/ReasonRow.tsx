'use client';

import type { JSX } from 'react';

import { Pencil } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import StatusBadge from '@/components/ui/StatusBadge';
import SwitcherRoot from '@/components/ui/Switcher/components/SwitcherRoot';
import { cn } from '@/components/utils';

import useSaveReason from '../hooks/useSaveReason';
import type { Reason } from '../types/Reason';

type ReasonRowProps = {
    reason: Reason;
    onEdit: () => void;
};

export default function ReasonRow({ reason, onEdit }: ReasonRowProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { submit, isPending } = useSaveReason(reason.id);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <li className="flex items-center gap-3 px-4 py-3">
            <span className={cn('min-w-0 flex-1 text-sm', !reason.isActive && 'text-muted-foreground line-through decoration-muted-foreground/40')}>
                {reason.label}
            </span>
            <StatusBadge tone={reason.isActive ? 'green' : 'neutral'} className="hidden sm:inline-flex">
                {reason.isActive ? 'Active' : 'Inactive'}
            </StatusBadge>
            <SwitcherRoot
                aria-label={`${reason.isActive ? 'Deactivate' : 'Activate'} “${reason.label}”`}
                checked={reason.isActive}
                disabled={isPending}
                onCheckedChange={(isActive: boolean) => submit({ label: reason.label, type: reason.type, isActive })}
            />
            <Button variant="outline" size="sm" onClick={onEdit}>
                <Pencil /> Edit
            </Button>
        </li>
    );
}
