'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { CircleCheck, CircleX, Pencil } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';

import { canDecideRequest, canEditRequest } from '../../functions/requestPermissions';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestDetails } from '../../types/RequestDetails';
import type { ApprovalDecisionTarget } from '../approvals/ApprovalDecisionDialog';
import ApprovalDecisionDialog from '../approvals/ApprovalDecisionDialog';

export default function RequestDetailsActions({ request }: { request: RequestDetails }): JSX.Element | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [target, setTarget] = useState<ApprovalDecisionTarget | null>(null);
    const canEdit = canEditRequest(request);
    const canDecide = canDecideRequest(request);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function openDecision(decision: ApprovalDecisionTarget['decision']): void {
        setTarget({ request, decision });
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
                    <Button variant="outline" onClick={() => openDecision('rejected')}>
                        <CircleX className="size-4" /> Reject
                    </Button>
                    <Button className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600" onClick={() => openDecision('approved')}>
                        <CircleCheck className="size-4" /> Approve
                    </Button>
                </>
            )}
            <ApprovalDecisionDialog target={target} onClose={() => setTarget(null)} />
        </div>
    );
}
