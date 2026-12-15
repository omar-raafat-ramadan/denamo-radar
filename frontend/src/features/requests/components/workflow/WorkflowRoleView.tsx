'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Inbox } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/Button';
import StateView from '@/components/ui/StateView';
import TableBody from '@/components/ui/Table/components/TableBody';
import TableCell from '@/components/ui/Table/components/TableCell';
import TableHead from '@/components/ui/Table/components/TableHead';
import TableHeader from '@/components/ui/Table/components/TableHeader';
import TableRoot from '@/components/ui/Table/components/TableRoot';
import TableRow from '@/components/ui/Table/components/TableRow';
import UserChip from '@/components/ui/UserChip';
import { cn } from '@/components/utils';
import { getWorkflowQueue } from '../../functions/getWorkflowQueue';
import useFetchWorkflowRequests from '../../hooks/useFetchWorkflowRequests';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { Request } from '../../types/Request';
import type { WorkflowRole } from '../../types/WorkflowRole';
import { BusinessImpactBadge, RequestStatusBadge, RequestTypeLabel } from '../RequestBadges';

import WorkflowStageDialog from './WorkflowStageDialog';

dayjs.extend(relativeTime);

const columns = ['Tracking ID', 'Request Title', 'Type', 'Business Impact', 'Requester', 'Department', 'Status', 'Updated'] as const;

type WorkflowRoleViewProps = {
    role: WorkflowRole;
    /** Stage from the URL. Falls back to the role's first stage when missing or unknown. */
    stageId?: string;
};

export default function WorkflowRoleView({ role, stageId }: WorkflowRoleViewProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const router = useRouter();
    const stage = role.stages.find((item) => item.id === stageId) ?? role.stages[0];
    const { requests: workflowRequests } = useFetchWorkflowRequests();
    const requests = getWorkflowQueue(stage, workflowRequests);
    const [target, setTarget] = useState<Request | null>(null);
    const RoleIcon = role.icon;
    const StageIcon = stage.icon;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    function renderQueue(): JSX.Element {
        if (requests.length === 0) {
            return <StateView icon={<Inbox />} title="You're all caught up" description={stage.emptyDescription} className="py-20" />;
        }

        return (
            <div className="overflow-x-auto">
                <TableRoot className="min-w-[1200px]">
                    <TableHeader className="bg-muted/40">
                        <TableRow className="hover:bg-transparent">
                            {columns.map((column) => (
                                <TableHead key={column} className="h-11 py-0 text-xs font-medium tracking-wide uppercase">
                                    {column}
                                </TableHead>
                            ))}
                            <TableHead className="h-11 py-0 text-end text-xs font-medium tracking-wide uppercase">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {requests.map((request) => (
                            <TableRow
                                key={request.id}
                                className="cursor-pointer"
                                onClick={(event) => {
                                    if ((event.target as HTMLElement).closest('a, button')) return;
                                    router.push(requestsRoutes.pages.details(request.id));
                                }}
                            >
                                <TableCell className="py-3 font-mono text-xs text-muted-foreground">{request.trackingId}</TableCell>
                                <TableCell className="max-w-72 py-3">
                                    <span className="block truncate font-medium" title={request.title}>
                                        {request.title}
                                    </span>
                                </TableCell>
                                <TableCell className="py-3">
                                    <RequestTypeLabel type={request.type} />
                                </TableCell>
                                <TableCell className="py-3">
                                    <BusinessImpactBadge impact={request.businessImpact} />
                                </TableCell>
                                <TableCell className="py-3">
                                    <UserChip name={request.requester.name} />
                                </TableCell>
                                <TableCell className="py-3 text-muted-foreground">{request.department}</TableCell>
                                <TableCell className="py-3">
                                    <RequestStatusBadge status={request.status} />
                                </TableCell>
                                <TableCell className="py-3 tabular-nums" title={dayjs(request.updatedAt).format('DD MMM YYYY, hh:mm a')}>
                                    {dayjs(request.updatedAt).fromNow()}
                                </TableCell>
                                <TableCell className="py-3">
                                    <div className="flex justify-end">
                                        <Button size="sm" onClick={() => setTarget(request)}>
                                            <StageIcon /> {stage.actionLabel}
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </TableRoot>
            </div>
        );
    }

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <RoleIcon className="size-6" />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{role.title}</h1>
                    <p className="text-sm text-pretty text-muted-foreground">{role.description}</p>
                </div>
            </header>

            {role.stages.length > 1 && (
                <nav aria-label={`${role.title} stages`} className="flex gap-2 overflow-x-auto pb-1">
                    {role.stages.map((tabStage) => {
                        const TabIcon = tabStage.icon;
                        const isActive = tabStage.id === stage.id;
                        return (
                            <Link
                                key={tabStage.id}
                                href={role.href(tabStage.id)}
                                replace
                                scroll={false}
                                aria-current={isActive ? 'page' : undefined}
                                className={cn(
                                    'inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors outline-none',
                                    'focus-visible:ring-[3px] focus-visible:ring-ring/50',
                                    isActive ? 'border-primary/40 bg-primary/10 text-primary' : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                                )}
                            >
                                <TabIcon className="size-4" aria-hidden />
                                {tabStage.navTitle}
                                <span
                                    className={cn(
                                        'rounded-full px-2 py-0.5 text-xs tabular-nums',
                                        isActive ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'
                                    )}
                                >
                                    {getWorkflowQueue(tabStage, workflowRequests).length}
                                </span>
                            </Link>
                        );
                    })}
                </nav>
            )}

            <section aria-label={stage.title} className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex items-start justify-between gap-3 border-b px-4 py-3">
                    <div className="flex min-w-0 flex-col gap-0.5">
                        <h2 className="text-sm font-bold">{stage.title}</h2>
                        <p className="text-xs text-pretty text-muted-foreground">{stage.description}</p>
                    </div>
                    <span
                        title={stage.queueTitle}
                        className="shrink-0 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 tabular-nums dark:text-amber-400"
                    >
                        {requests.length}
                    </span>
                </div>
                {renderQueue()}
            </section>

            <WorkflowStageDialog stage={stage} request={target} onClose={() => setTarget(null)} />
        </div>
    );
}
