'use client';

import type { JSX } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useLocale } from '@/i18n/LocaleProvider';

import type { UserListItem } from '../types/User';

import UserForm from './UserForm';

type UserDialogProps = {
    user: UserListItem | null;
    onClose: () => void;
};

export default function UserDialog({ user, onClose }: UserDialogProps): JSX.Element {
    const { t } = useLocale();
    return (
        <Dialog open={user !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-xl">
                {user && (
                    <>
                        <DialogHeader className="gap-1 border-b px-6 pt-6 pb-5 text-left sm:text-left">
                            <DialogTitle className="pe-8">{t.pages.editUser}</DialogTitle>
                            <DialogDescription>Change {user.name}’s role and department, or choose which departments they are the HOD of.</DialogDescription>
                        </DialogHeader>

                        {/* key remounts the form (and its defaults) for each user */}
                        <UserForm key={user.id} user={user} onCancel={onClose} onDone={onClose} />
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
