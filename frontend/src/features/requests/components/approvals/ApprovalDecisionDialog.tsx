'use client';

import type { JSX } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import type { Request } from '../../types/Request';
import type { RequestDecisionRequestBody } from '../../types/RequestDecisionRequestBody';
import RequestSummaryCard from '../RequestSummaryCard';

import ApprovalDecisionForm from './ApprovalDecisionForm';

export type ApprovalDecisionTarget = {
    request: Request;
    decision: RequestDecisionRequestBody['decision'];
};

type ApprovalDecisionDialogProps = {
    target: ApprovalDecisionTarget | null;
    onClose: () => void;
};

export default function ApprovalDecisionDialog({ target, onClose }: ApprovalDecisionDialogProps): JSX.Element {
    return (
        <Dialog open={target !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-xl">
                {target && (
                    <>
                        <DialogHeader className="gap-4 border-b px-6 pt-6 pb-5 text-left sm:text-left">
                            <div className="flex flex-col gap-1 pe-8">
                                <DialogTitle>Review request</DialogTitle>
                                <DialogDescription>Check the details, then approve or reject this request.</DialogDescription>
                            </div>

                            <RequestSummaryCard request={target.request} />
                        </DialogHeader>

                        {/* key remounts the form (and its defaults) for each request or preset decision */}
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
