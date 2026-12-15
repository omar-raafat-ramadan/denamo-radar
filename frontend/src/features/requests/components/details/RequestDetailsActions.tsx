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
import { useLocale } from '@/i18n/LocaleProvider';

import { useRequestWorkflowActions } from '../../hooks/useRequestWorkflowActions';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestAction } from '../../types/Request';
import type { RequestDetails } from '../../types/RequestDetails';
import type { ApprovalDecisionTarget } from '../approvals/ApprovalDecisionDialog';
import ApprovalDecisionDialog from '../approvals/ApprovalDecisionDialog';
import type { WorkflowModalType } from '../workflow/dialogs/workflowDialog.types';
import RequestWorkflowDialogs from '../workflow/RequestWorkflowDialogs';

export default function RequestDetailsActions({ request }: { request: RequestDetails }): JSX.Element | null {
    const { t } = useLocale();
    const a = t.actions;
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
                    <Pencil className="size-4" /> {request.status === 'DRAFT' ? a.continueDraft : a.editRequest}
                </Link>
            )}

            {available.has('SUBMIT') && (
                <Button disabled={actions.submitDraft.isPending} onClick={() => actions.submitDraft.mutate()}>
                    {actions.submitDraft.isPending ? <Loader2Icon className="size-4 animate-spin" /> : <Send className="size-4" />}
                    {a.submitDraft}
                </Button>
            )}

            {available.has('DELETE_DRAFT') && (
                <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setDeleteDialogOpen(true)}>
                    <Trash2 className="size-4" /> {a.deleteDraft}
                </Button>
            )}

            {available.has('HOD_REJECT') && (
                <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setHodTarget({ request, decision: 'rejected' })}>
                    <CircleX className="size-4" /> {a.reject}
                </Button>
            )}

            {available.has('HOD_APPROVE') && (
                <Button
                    className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600"
                    onClick={() => setHodTarget({ request, decision: 'approved' })}
                >
                    <CircleCheck className="size-4" /> {a.approve}
                </Button>
            )}

            {available.has('PRODUCT_TRIAGE') && (
                <Button onClick={() => setActiveModal('triage')}>
                    <Filter className="size-4" /> {a.triage}
                </Button>
            )}

            {available.has('TECH_ASSESS') && (
                <Button onClick={() => setActiveModal('assess')}>
                    <Gauge className="size-4" /> {a.technicalAssessment}
                </Button>
            )}

            {available.has('DECLINE_REQUEST') && (
                <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setActiveModal('decline')}>
                    <CircleX className="size-4" /> {a.decline}
                </Button>
            )}

            {available.has('PRIORITIZE') && (
                <Button onClick={() => setActiveModal('prioritize')}>
                    <Flag className="size-4" /> {a.prioritize}
                </Button>
            )}

            {available.has('FINALIZE_REQUIREMENTS') && (
                <Button onClick={() => setActiveModal('finalize-requirements')}>
                    <ListChecks className="size-4" /> {a.finalizeRequirements}
                </Button>
            )}

            {available.has('SCHEDULE_DEVELOPMENT') && (
                <Button variant="outline" onClick={() => setActiveModal('schedule-development')}>
                    <CalendarRange className="size-4" /> {a.scheduleDev}
                </Button>
            )}

            {available.has('START_IMPLEMENTATION') && (
                <Button disabled={actions.startDevelopment.isPending} onClick={() => actions.startDevelopment.mutate()}>
                    {actions.startDevelopment.isPending ? <Loader2Icon className="size-4 animate-spin" /> : <Play className="size-4" />}
                    {a.startDevelopment}
                </Button>
            )}

            {available.has('COMPLETE_DEVELOPMENT') && (
                <Button onClick={() => setActiveModal('complete-development')}>
                    <Send className="size-4" /> {a.completeHandover}
                </Button>
            )}

            {available.has('QA_TEST') && (
                <>
                    <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setActiveModal('qa-fail')}>
                        <CircleX className="size-4" /> {a.failQa}
                    </Button>
                    <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('qa-pass')}>
                        <CircleCheck className="size-4" /> {a.passQa}
                    </Button>
                </>
            )}

            {available.has('UAT_VERIFY') && (
                <>
                    <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setActiveModal('uat-reject')}>
                        <CircleX className="size-4" /> {a.rejectUat}
                    </Button>
                    <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('uat-approve')}>
                        <CircleCheck className="size-4" /> {a.approveUat}
                    </Button>
                </>
            )}

            {available.has('APPROVE_RELEASE') && (
                <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('release-approve')}>
                    <CircleCheck className="size-4" /> {a.authorizeRelease}
                </Button>
            )}

            {available.has('RECORD_RELEASE') && (
                <Button onClick={() => setActiveModal('record-release')}>
                    <Send className="size-4" /> {a.recordRelease}
                </Button>
            )}

            {available.has('CLOSE_REQUEST') && (
                <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => setActiveModal('close-request')}>
                    <CircleCheck className="size-4" /> {a.verifyClose}
                </Button>
            )}

            <ApprovalDecisionDialog target={hodTarget} onClose={() => setHodTarget(null)} />
            <RequestWorkflowDialogs request={request} activeModal={activeModal} onClose={() => setActiveModal(null)} />

            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{a.deleteDraftTitle}</DialogTitle>
                        <DialogDescription>{a.deleteDraftDesc}</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                            {t.common.cancel}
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
                            {a.deleteDraft}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
