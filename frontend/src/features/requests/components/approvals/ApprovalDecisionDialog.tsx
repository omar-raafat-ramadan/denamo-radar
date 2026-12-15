'use client';

import type { JSX } from 'react';

import { Building2, UserRound } from 'lucide-react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import type { Request } from '../../types/Request';
import type { RequestDecisionRequestBody } from '../../types/RequestDecisionRequestBody';
import { BusinessImpactBadge, RequestTypeLabel } from '../RequestBadges';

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

                            <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="font-mono text-xs text-muted-foreground">{target.request.trackingId}</p>
                                        <p className="mt-1 leading-snug font-medium text-pretty">{target.request.title}</p>
                                    </div>
                                    <BusinessImpactBadge impact={target.request.businessImpact} />
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                                    <RequestTypeLabel type={target.request.type} />
                                    <span className="inline-flex items-center gap-1.5">
                                        <UserRound className="size-3.5" aria-hidden />
                                        {target.request.requester.name}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <Building2 className="size-3.5" aria-hidden />
                                        {target.request.department}
                                    </span>
                                </div>
                            </div>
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
