'use client';

import type { JSX } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useLocale } from '@/i18n/LocaleProvider';

import type { Request } from '../../types/Request';
import RequestSummaryCard from '../RequestSummaryCard';

import ApprovalDecisionForm from './ApprovalDecisionForm';

export type ApprovalDecisionTarget = {
    request: Request;
    decision: 'approved' | 'rejected';
};

type ApprovalDecisionDialogProps = {
    target: ApprovalDecisionTarget | null;
    onClose: () => void;
};

export default function ApprovalDecisionDialog({ target, onClose }: ApprovalDecisionDialogProps): JSX.Element {
    const { t } = useLocale();
    return (
        <Dialog open={target !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-xl">
                {target && (
                    <>
                        <DialogHeader className="gap-4 border-b px-6 pt-6 pb-5 text-left sm:text-left">
                            <div className="flex flex-col gap-1 pe-8">
                                <DialogTitle>{t.dialogs.reviewRequest}</DialogTitle>
                                <DialogDescription>{t.approvals.description}</DialogDescription>
                            </div>

                            <RequestSummaryCard request={target.request} />
                        </DialogHeader>

                        <ApprovalDecisionForm
                            key={`${target.request.id}-${target.decision}`}
                            request={target.request}
                            initialDecision={target.decision}
                            onCancel={onClose}
                            onDone={onClose}
                        />
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
