'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { CircleAlert, ExternalLink, Inbox, Info, RotateCw } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import StateView from '@/components/ui/StateView';
import TableBody from '@/components/ui/Table/components/TableBody';
import TableCell from '@/components/ui/Table/components/TableCell';
import TableHead from '@/components/ui/Table/components/TableHead';
import TableHeader from '@/components/ui/Table/components/TableHeader';
import TableRoot from '@/components/ui/Table/components/TableRoot';
import TableRow from '@/components/ui/Table/components/TableRow';
import TableSkeleton from '@/components/ui/TableSkeleton';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';

import useFetchQueue from '../../hooks/useFetchQueue';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { Request, RequestStatus } from '../../types/Request';
import {
    BusinessImpactBadge,
    RequestPriorityBadge,
    RequestStatusBadge,
    RequestTypeLabel,
    TechnicalSeverityBadge,
} from '../RequestBadges';

import type { WorkflowModalType } from './dialogs/workflowDialog.types';
import RequestWorkflowDialogs from './RequestWorkflowDialogs';

dayjs.extend(relativeTime);

export type QueueActionConfig = {
    label: string;
    modal: Exclude<WorkflowModalType, null>;
    variant?: 'default' | 'outline' | 'destructive';
    whenStatuses?: RequestStatus[];
};

export type BackendQueueTab = {
    id: string;
    label: string;
    description: string;
    endpoint: string;
    queryKey: string;
    status?: RequestStatus;
    emptyTitle: string;
    emptyDescription: string;
    notice?: string;
    actions?: QueueActionConfig[];
};

type BackendQueueViewProps = {
    title: string;
    description: string;
    tabs: BackendQueueTab[];
    initialTabId?: string;
};

export default function BackendQueueView({
    title,
    description,
    tabs,
    initialTabId,
}: BackendQueueViewProps): JSX.Element {
    const router = useRouter();
    const matchedInitial = tabs.find((t) => t.id === initialTabId)?.id ?? tabs[0].id;
    const [activeTabId, setActiveTabId] = useState(matchedInitial);
    const [page, setPage] = useState(1);
    const [modalState, setModalState] = useState<{ request: Request; modal: WorkflowModalType } | null>(null);

    const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

    const { requests, meta, showLoader, isError, refetch } = useFetchQueue(
        activeTab.endpoint,
        [activeTab.queryKey],
        {
            ...(activeTab.status ? { status: activeTab.status } : {}),
            page,
            limit: 15,
        }
    );

    function selectTab(id: string): void {
        setActiveTabId(id);
        setPage(1);
    }

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                <p className="text-sm text-pretty text-muted-foreground">{description}</p>
            </header>

            {tabs.length > 1 && (
                <div className="flex flex-wrap gap-2 border-b pb-3">
                    {tabs.map((tab) => {
                        const isActive = tab.id === activeTab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => selectTab(tab.id)}
                                className={cn(
                                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                                    isActive
                                        ? 'bg-primary text-primary-foreground shadow-xs'
                                        : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                                )}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            )}

            {activeTab.notice && (
                <div className="flex items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm text-sky-900 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-200">
                    <Info className="mt-0.5 size-4 shrink-0" />
                    <p>{activeTab.notice}</p>
                </div>
            )}

            <section className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                    <div>
                        <h2 className="text-sm font-bold">{activeTab.label}</h2>
                        <p className="text-xs text-muted-foreground">{activeTab.description}</p>
                    </div>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary tabular-nums">
                        {showLoader ? '…' : (meta?.total ?? requests.length)}
                    </span>
                </div>

                {showLoader ? (
                    <TableSkeleton rows={5} />
                ) : isError ? (
                    <StateView
                        variant="destructive"
                        icon={<CircleAlert />}
                        title="Couldn't load queue"
                        description="You may not have permission for this queue or the server returned an error."
                        action={
                            <Button variant="outline" onClick={refetch}>
                                <RotateCw className="size-4" /> Try again
                            </Button>
                        }
                    />
                ) : requests.length === 0 ? (
                    <StateView
                        icon={<Inbox />}
                        title={activeTab.emptyTitle}
                        description={activeTab.emptyDescription}
                        className="py-20"
                    />
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <TableRoot className="min-w-[1100px]">
                                <TableHeader className="bg-muted/40">
                                    <TableRow className="hover:bg-transparent">
                                        <TableHead className="h-11 py-0 text-xs font-medium tracking-wide uppercase">Tracking ID</TableHead>
                                        <TableHead className="h-11 py-0 text-xs font-medium tracking-wide uppercase">Title</TableHead>
                                        <TableHead className="h-11 py-0 text-xs font-medium tracking-wide uppercase">Type</TableHead>
                                        <TableHead className="h-11 py-0 text-xs font-medium tracking-wide uppercase">Status</TableHead>
                                        <TableHead className="h-11 py-0 text-xs font-medium tracking-wide uppercase">Impact / Priority</TableHead>
                                        <TableHead className="h-11 py-0 text-xs font-medium tracking-wide uppercase">Department</TableHead>
                                        <TableHead className="h-11 py-0 text-xs font-medium tracking-wide uppercase">Updated</TableHead>
                                        <TableHead className="h-11 py-0 text-end text-xs font-medium tracking-wide uppercase">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {requests.map((request) => {
                                        const rowActions = (activeTab.actions ?? []).filter(
                                            (a) => !a.whenStatuses || a.whenStatuses.includes(request.status)
                                        );

                                        return (
                                            <TableRow
                                                key={request.id}
                                                className="cursor-pointer"
                                                onClick={(event) => {
                                                    if ((event.target as HTMLElement).closest('a, button')) return;
                                                    router.push(requestsRoutes.pages.details(request.id));
                                                }}
                                            >
                                                <TableCell className="py-3 font-mono text-xs text-muted-foreground">
                                                    {request.trackingId ?? 'DRAFT'}
                                                </TableCell>
                                                <TableCell className="max-w-72 py-3">
                                                    <Link
                                                        href={requestsRoutes.pages.details(request.id)}
                                                        className="block truncate font-medium hover:underline"
                                                        title={request.title ?? undefined}
                                                    >
                                                        {request.title || 'Untitled request'}
                                                    </Link>
                                                    {request.sprintName && (
                                                        <span className="text-xs text-muted-foreground">
                                                            {request.developmentPlanType}: {request.sprintName}
                                                        </span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="py-3">
                                                    <RequestTypeLabel type={request.type} />
                                                </TableCell>
                                                <TableCell className="py-3">
                                                    <RequestStatusBadge status={request.status} />
                                                </TableCell>
                                                <TableCell className="py-3">
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        <BusinessImpactBadge impact={request.businessImpact} />
                                                        {request.priority && <RequestPriorityBadge priority={request.priority} />}
                                                        {request.technicalSeverity && (
                                                            <TechnicalSeverityBadge severity={request.technicalSeverity} />
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="py-3 text-muted-foreground">{request.department.name}</TableCell>
                                                <TableCell
                                                    className="py-3 tabular-nums"
                                                    title={dayjs(request.updatedAt).format(appConfig.formatter.dateTime)}
                                                >
                                                    {dayjs(request.updatedAt).fromNow()}
                                                </TableCell>
                                                <TableCell className="py-3">
                                                    <div className="flex items-center justify-end gap-1.5">
                                                        {rowActions.map((action) => (
                                                            <Button
                                                                key={action.label}
                                                                size="sm"
                                                                variant={action.variant ?? 'default'}
                                                                onClick={() => setModalState({ request, modal: action.modal })}
                                                            >
                                                                {action.label}
                                                            </Button>
                                                        ))}
                                                        <Link
                                                            href={requestsRoutes.pages.details(request.id)}
                                                            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                                                        >
                                                            <ExternalLink className="size-3.5" /> Details
                                                        </Link>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </TableRoot>
                        </div>

                        {meta && meta.totalPages > 1 && (
                            <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                                <span>
                                    Page {meta.page} of {meta.totalPages} ({meta.total} total)
                                </span>
                                <div className="flex items-center gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        disabled={meta.page <= 1}
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                    >
                                        Previous
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        disabled={meta.page >= meta.totalPages}
                                        onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                                    >
                                        Next
                                    </Button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </section>

            {modalState && (
                <RequestWorkflowDialogs
                    request={modalState.request}
                    activeModal={modalState.modal}
                    onClose={() => setModalState(null)}
                />
            )}
        </div>
    );
}
