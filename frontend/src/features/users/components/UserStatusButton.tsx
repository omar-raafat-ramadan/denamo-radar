'use client';

import type { JSX } from 'react';

import { Loader2Icon, UserCheck, UserX } from 'lucide-react';

import { Button } from '@/components/ui/Button';

import useSetUserStatus from '../hooks/useSetUserStatus';
import type { UserListItem } from '../types/User';

export default function UserStatusButton({ user }: { user: UserListItem }): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { submit, isPending } = useSetUserStatus(user.id);
    // A HOD can't be deactivated until another HOD takes over their departments.
    const isBlocked = user.isActive && user.headOf.length > 0;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Button
            variant="outline"
            size="sm"
            disabled={isPending || isBlocked}
            title={isBlocked ? `Assign another HOD to ${user.headOf.map((department) => department.name).join(', ')} first` : undefined}
            className={user.isActive ? 'text-destructive hover:text-destructive' : undefined}
            onClick={() => submit(!user.isActive)}
        >
            {isPending ? <Loader2Icon className="animate-spin" /> : user.isActive ? <UserX /> : <UserCheck />}
            {user.isActive ? 'Deactivate' : 'Activate'}
        </Button>
    );
}
