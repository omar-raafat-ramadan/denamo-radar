'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { CircleCheck, CircleX, Loader2Icon, Pencil } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextArea from '@/components/ui/TextArea';

import { canDecideRequest, canEditRequest } from '../../functions/requestPermissions';
import useDecideRequest from '../../hooks/useDecideRequest';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestDecisionRequestBody } from '../../types/RequestDecisionRequestBody';
import type { RequestDetails } from '../../types/RequestDetails';

type Decision = RequestDecisionRequestBody['decision'];

const dialogCopy: Record<Decision, { title: string; description: string; confirm: string; commentLabel: string }> = {
    approved: {
        title: 'Approve this request?',
        description: 'It moves on to assessment and the requester is notified.',
        confirm: 'Approve request',
        commentLabel: 'Comment (optional)',
    },
    rejected: {
        title: 'Reject this request?',
        description: 'It goes back to the requester with your reason. They can submit a new request later.',
        confirm: 'Reject request',
        commentLabel: 'Reason for rejection',
    },
};

const commentMaxLength = 500;

export default function RequestDetailsActions({ request }: { request: RequestDetails }): JSX.Element | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { decide, isPending, pendingDecision } = useDecideRequest(request.id);
    const [openDecision, setOpenDecision] = useState<Decision | null>(null);
    const [comment, setComment] = useState('');
    const [isCommentTouched, setIsCommentTouched] = useState(false);

    const canEdit = canEditRequest(request);
    const canDecide = canDecideRequest(request);
    const isCommentMissing = openDecision === 'rejected' && comment.trim().length === 0;
    const copy = openDecision ? dialogCopy[openDecision] : null;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function openDialog(decision: Decision): void {
        setComment('');
        setIsCommentTouched(false);
        setOpenDecision(decision);
    }

    function confirmDecision(): void {
        if (!openDecision) return;
        if (isCommentMissing) {
            setIsCommentTouched(true);
            return;
        }
        decide({ decision: openDecision, comment: comment.trim() }, () => setOpenDecision(null));
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (!canEdit && !canDecide) return null;

    return (
        <div className="flex flex-wrap items-center gap-2">
            {canEdit && (
                <Link href={requestsRoutes.pages.edit(request.id)} className={buttonVariants({ variant: canDecide ? 'outline' : 'default' })}>
                    <Pencil className="size-4" /> {request.status === 'draft' ? 'Continue draft' : 'Edit request'}
                </Link>
            )}
            {canDecide && (
                <>
                    <Button variant="outline" onClick={() => openDialog('rejected')} disabled={isPending}>
                        <CircleX className="size-4" /> Reject
                    </Button>
                    <Button onClick={() => openDialog('approved')} disabled={isPending}>
                        <CircleCheck className="size-4" /> Approve
                    </Button>
                </>
            )}

            <Dialog open={openDecision !== null} onOpenChange={(isOpen) => !isOpen && !isPending && setOpenDecision(null)}>
                <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md">
                    {copy && (
                        <>
                            <DialogHeader>
                                <DialogTitle>{copy.title}</DialogTitle>
                                <DialogDescription>
                                    <span className="font-mono">{request.trackingId}</span> · {copy.description}
                                </DialogDescription>
                            </DialogHeader>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="decision-comment" className="text-sm font-medium">
                                    {copy.commentLabel}
                                </label>
                                <TextArea
                                    id="decision-comment"
                                    value={comment}
                                    maxLength={commentMaxLength}
                                    rows={4}
                                    placeholder={openDecision === 'rejected' ? 'Explain why so the requester knows what to change.' : 'Add context for the team.'}
                                    onChange={(event) => setComment(event.target.value)}
                                    onBlur={() => setIsCommentTouched(true)}
                                    aria-invalid={isCommentTouched && isCommentMissing}
                                    aria-describedby="decision-comment-hint"
                                    disabled={isPending}
                                />
                                <div id="decision-comment-hint" className="flex justify-between gap-3 text-xs">
                                    <span className="text-destructive">{isCommentTouched && isCommentMissing ? 'This field is required.' : ''}</span>
                                    <span className="text-muted-foreground tabular-nums">
                                        {comment.length}/{commentMaxLength}
                                    </span>
                                </div>
                            </div>
                            <DialogFooter className="flex-col gap-2 sm:flex-row">
                                <Button variant="outline" onClick={() => setOpenDecision(null)} disabled={isPending}>
                                    Cancel
                                </Button>
                                <Button variant={openDecision === 'rejected' ? 'destructive' : 'default'} onClick={confirmDecision} disabled={isPending}>
                                    {pendingDecision === openDecision && isPending && <Loader2Icon className="size-4 animate-spin" />} {copy.confirm}
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
