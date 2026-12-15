'use client';

import type { JSX } from 'react';
import { useEffect, useRef } from 'react';

import { ArrowLeft, CircleCheck, Eye, Plus, Zap } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import Callout from '@/components/ui/Callout';
import CopyButton from '@/components/ui/CopyButton';
import UserChip from '@/components/ui/UserChip';
import { cn } from '@/components/utils';

import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestUpserted } from '../../types/RequestUpserted';
import { RequestStatusBadge } from '../RequestBadges';

type RequestSubmittedConfirmationProps = {
    request: RequestUpserted;
    onStartNewRequest: () => void;
};

export default function RequestSubmittedConfirmation({ request, onStartNewRequest }: RequestSubmittedConfirmationProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const containerRef = useRef<HTMLElement>(null);
    const isExpedited = request.status === 'pending_tech_review';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Side Effects
    // ----------------------------------------------------------------------------------------------------
    useEffect(() => {
        containerRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        containerRef.current?.focus({ preventScroll: true });
    }, []);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <section
            ref={containerRef}
            tabIndex={-1}
            aria-live="polite"
            className="mx-auto flex w-full max-w-xl scroll-mt-6 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm outline-none"
        >
            <div className="flex flex-col items-center gap-3 px-6 pt-8 pb-6 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-green-500/10 text-green-600 ring-8 ring-green-500/5 dark:text-green-400">
                    <CircleCheck className="size-6" aria-hidden />
                </span>
                <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold tracking-tight">Request submitted successfully.</h2>
                    <p className="text-sm text-muted-foreground">Use this tracking ID to follow its progress.</p>
                </div>
                <CopyButton value={request.trackingId} aria-label={`Copy tracking ID ${request.trackingId}`}>
                    <span className="text-muted-foreground">Tracking ID:</span> {request.trackingId}
                </CopyButton>
            </div>

            <dl className="flex flex-col divide-y border-y text-sm">
                <div className="flex items-center justify-between gap-4 px-6 py-3">
                    <dt className="text-muted-foreground">Request status</dt>
                    <dd>
                        <RequestStatusBadge status={request.status} />
                    </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-6 py-3">
                    <dt className="text-muted-foreground">Next owner</dt>
                    <dd className="min-w-0">
                        <UserChip name={request.currentOwner.name} suffix={`· ${request.currentOwner.role}`} />
                    </dd>
                </div>
            </dl>

            <div className="flex flex-col gap-4 px-6 py-5">
                {isExpedited && (
                    <Callout tone="orange" icon={Zap} title="Expedited as a critical defect">
                        It skipped HOD approval and went straight to Technology triage. Your HOD has been notified.
                    </Callout>
                )}

                <Link href={requestsRoutes.pages.details(request.id)} className={cn(buttonVariants(), 'w-full')}>
                    <Eye className="size-4" /> View request
                </Link>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <Link href={requestsRoutes.pages.list()} className={buttonVariants({ variant: 'outline' })}>
                        <ArrowLeft className="size-4" /> Back to My Requests
                    </Link>
                    <Button type="button" variant="ghost" onClick={onStartNewRequest}>
                        <Plus className="size-4" /> Submit another
                    </Button>
                </div>
            </div>
        </section>
    );
}
