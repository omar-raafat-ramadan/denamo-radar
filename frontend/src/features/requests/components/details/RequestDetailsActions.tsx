'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import {
    CalendarRange,
    CircleCheck,
    CircleX,
    Filter,
    Flag,
    Gauge,
    ListChecks,
    Loader2Icon,
    Pencil,
    Play,
    Send,
    Trash2,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

import { useRequestWorkflowActions } from '../../hooks/useRequestWorkflowActions';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestAction } from '../../types/Request';
import type { RequestDetails } from '../../types/RequestDetails';
import type { ApprovalDecisionTarget } from '../approvals/ApprovalDecisionDialog';
import ApprovalDecisionDialog from '../approvals/ApprovalDecisionDialog';
import type { WorkflowModalType } from '../workflow/dialogs/workflowDialog.types';
import RequestWorkflowDialogs from '../workflow/RequestWorkflowDialogs';

export default function RequestDetailsActions({ request }: { request: RequestDetails }): JSX.Element | null {
    const router = useRouter();
    const actions = useRequestWorkflowActions(request.id);
    const [hodTarget, setHodTarget] = useState<ApprovalDecisionTarget | null>(null);
    const [activeModal, setActiveModal] = useState<WorkflowModalType>(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const available = new Set<RequestAction>(request.availableActions ?? []);

    if (available.size === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-2">
            {available.has('EDIT') && (
                <Link href={requestsRoutes.pages.edit(request.id)} className={buttonVariants({ variant: 'outline' })}>
                    <Pencil className="size-4" /> {request.status === 'DRAFT' ? 'Continue draft' : 'Edit request'}
                </Link>
            )}

            {available.has('SUBMIT') && (
                <Button disabled={actions.submitDraft.isPending} onClick={() => actions.submitDraft.mutate()}>
                    {actions.submitDraft.isPending ? <Loader2Icon className="size-4 animate-spin" /> : <Send className="size-4" />}
                    Submit draft
                </Button>
            )}

            {available.has('DELETE_DRAFT') && (
                <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setDeleteDialogOpen(true)}>
                    <Trash2 className="size-4" /> Delete draft
                </Button>
            )}

            {available.has('HOD_REJECT') && (
                <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setHodTarget({ request, decision: 'rejected' })}>
                    <CircleX className="size-4" /> Reject
                </Button>
            )}

            {available.has('HOD_APPROVE') && (
                <Button
                    className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600"
                    onClick={() => setHodTarget({ request, decision: 'approved' })}
                >
                    <CircleCheck className="size-4" /> Approve
                </Button>
            )}

            {available.has('PRODUCT_TRIAGE') && (
                <Button onClick={() => setActiveModal('triage')}>
                    <Filter className="size-4" /> Triage
                </Button>
            )}

            {available.has('TECH_ASSESS') && (
                <Button onClick={() => setActiveModal('assess')}>
                    <Gauge className="size-4" /> Technical Assessment
                </Button>
            )}

            {available.has('DECLINE_REQUEST') && (
                <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setActiveModal('decline')}>
                    <CircleX className="size-4" /> Decline
                </Button>
            )}

            {available.has('PRIORITIZE') && (
                <Button onClick={() => setActiveModal('prioritize')}>
                    <Flag className="size-4" /> Prioritize
                </Button>
            )}

            {available.has('FINALIZE_REQUIREMENTS') && (
                <Button onClick={() => setActiveModal('finalize-requirements')}>
                    <ListChecks className="size-4" /> Finalize Requirements
                </Button>
            )}

            {available.has('SCHEDULE_DEVELOPMENT') && (
                <Button variant="outline" onClick={() => setActiveModal('schedule-development')}>
                    <CalendarRange className="size-4" /> Schedule Dev
                </Button>
            )}

            {available.has('START_IMPLEMENTATION') && (
                <Button disabled={actions.startDevelopment.isPending} onClick={() => actions.startDevelopment.mutate()}>
                    {actions.startDevelopment.isPending ? <Loader2Icon className="size-4 animate-spin" /> : <Play className="size-4" />}
                    Start Development
                </Button>
            )}

            {available.has('COMPLETE_DEVELOPMENT') && (
                <Button onClick={() => setActiveModal('complete-development')}>
                    <Send className="size-4" /> Complete &amp; Handover to QA
                </Button>
            )}

            {available.has('QA_TEST') && (
                <>
                    <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setActiveModal('qa-fail')}>
                        <CircleX className="size-4" /> Fail QA
                    </Button>
                    <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('qa-pass')}>
                        <CircleCheck className="size-4" /> Pass QA
                    </Button>
                </>
            )}

            {available.has('UAT_VERIFY') && (
                <>
                    <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setActiveModal('uat-reject')}>
                        <CircleX className="size-4" /> Reject UAT
                    </Button>
                    <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('uat-approve')}>
                        <CircleCheck className="size-4" /> Approve UAT
                    </Button>
                </>
            )}

            {available.has('APPROVE_RELEASE') && (
                <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('release-approve')}>
                    <CircleCheck className="size-4" /> Authorize Release
                </Button>
            )}

            {available.has('RECORD_RELEASE') && (
                <Button onClick={() => setActiveModal('record-release')}>
                    <Send className="size-4" /> Record Production Release
                </Button>
            )}

            {available.has('CLOSE_REQUEST') && (
                <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('close-request')}>
                    <CircleCheck className="size-4" /> Verify &amp; Close
                </Button>
            )}

            <ApprovalDecisionDialog target={hodTarget} onClose={() => setHodTarget(null)} />
            <RequestWorkflowDialogs request={request} activeModal={activeModal} onClose={() => setActiveModal(null)} />

            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Delete draft?</DialogTitle>
                        <DialogDescription>This permanently deletes the draft and any uploaded attachments.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            disabled={actions.deleteDraft.isPending}
                            onClick={() =>
                                actions.deleteDraft.mutate(undefined, {
                                    onSuccess: () => {
                                        setDeleteDialogOpen(false);
                                        router.push(requestsRoutes.pages.list());
                                    },
                                })
                            }
                        >
                            {actions.deleteDraft.isPending && <Loader2Icon className="size-4 animate-spin" />}
                            Delete draft
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
