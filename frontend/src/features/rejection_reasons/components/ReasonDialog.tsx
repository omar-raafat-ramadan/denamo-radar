'use client';

import type { JSX } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useLocale } from '@/i18n/LocaleProvider';

import type { Reason, ReasonType } from '../types/Reason';

import ReasonForm from './ReasonForm';

export type ReasonDialogTarget = {
    /** The reason to edit, or null to add one. */
    reason: Reason | null;
    type: ReasonType;
};

type ReasonDialogProps = {
    target: ReasonDialogTarget | null;
    onClose: () => void;
};

export default function ReasonDialog({ target, onClose }: ReasonDialogProps): JSX.Element {
    const { t } = useLocale();
    return (
        <Dialog open={target !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg">
                {target && (
                    <>
                        <DialogHeader className="gap-1 border-b px-6 pt-6 pb-5 text-left sm:text-left">
                            <DialogTitle className="pe-8">{target.reason ? t.pages.editReasonShort : t.pages.addReasonShort}</DialogTitle>
                            <DialogDescription>
                                {target.reason ? 'Change the wording, type or availability of this reason.' : 'Add a reason people can choose when they decline or reject.'}
                            </DialogDescription>
                        </DialogHeader>

                        {/* key remounts the form (and its defaults) for each reason */}
                        <ReasonForm key={target.reason?.id ?? `new-${target.type}`} reason={target.reason} initialType={target.type} onCancel={onClose} onDone={onClose} />
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
