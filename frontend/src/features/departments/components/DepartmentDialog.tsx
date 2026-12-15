'use client';

import type { JSX } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useLocale } from '@/i18n/LocaleProvider';

import type { DepartmentListItem } from '../types/Department';

import DepartmentForm from './DepartmentForm';

export type DepartmentDialogTarget = {
    /** The department to edit, or null to create one. */
    department: DepartmentListItem | null;
};

type DepartmentDialogProps = {
    target: DepartmentDialogTarget | null;
    onClose: () => void;
};

export default function DepartmentDialog({ target, onClose }: DepartmentDialogProps): JSX.Element {
    const { t } = useLocale();
    return (
        <Dialog open={target !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg">
                {target && (
                    <>
                        <DialogHeader className="gap-1 border-b px-6 pt-6 pb-5 text-left sm:text-left">
                            <DialogTitle className="pe-8">{target.department ? t.pages.editDepartment : t.pages.newDepartment}</DialogTitle>
                            <DialogDescription>
                                {target.department ? 'Rename the department or assign a different HOD.' : 'Add a department and choose who approves its requests.'}
                            </DialogDescription>
                        </DialogHeader>

                        {/* key remounts the form (and its defaults) for each department */}
                        <DepartmentForm key={target.department?.id ?? 'new'} department={target.department} onCancel={onClose} onDone={onClose} />
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
