'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { CircleAlert, CircleCheck, CircleX, ClipboardCheck, RotateCw } from 'lucide-react';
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
import TableSkeleton from '@/components/ui/TableSkeleton';
import UserChip from '@/components/ui/UserChip';
import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';

import useFetchApprovalQueue from '../../hooks/useFetchApprovalQueue';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { Request } from '../../types/Request';
import { BusinessImpactBadge, RequestTypeLabel } from '../RequestBadges';

import type { ApprovalDecisionTarget } from './ApprovalDecisionDialog';
import ApprovalDecisionDialog from './ApprovalDecisionDialog';

dayjs.extend(relativeTime);


export default function ApprovalsQueue(): JSX.Element {
    const router = useRouter();
    const { t, locale } = useLocale();
    const { requests, showLoader, isError, refetch } = useFetchApprovalQueue();
    const [target, setTarget] = useState<ApprovalDecisionTarget | null>(null);

    function openDecision(request: Request, decision: 'approved' | 'rejected'): void {
        setTarget({ request, decision });
    }

    function renderContent(): JSX.Element {
        if (showLoader) return <TableSkeleton rows={4} />;

        if (isError) {
            return (
                <StateView
                    variant="destructive"
                    icon={<CircleAlert />}
                    title={t.approvals.loadErrorTitle}
                    description={t.approvals.loadErrorDesc}
                    action={
                        <Button variant="outline" onClick={refetch}>
                            <RotateCw className="size-4" /> {t.common.tryAgain}
                        </Button>
                    }
                />
            );
        }

        if (requests.length === 0) {
            return (
                <StateView
                    icon={<ClipboardCheck />}
                    title={t.approvals.allCaughtUpTitle}
                    description={t.approvals.allCaughtUpDesc}
                    className="py-20"
                />
            );
        }

        return (
            <div className="overflow-x-auto">
                <TableRoot className="min-w-[1100px]">
                    <TableHeader className="bg-muted/40">
                        <TableRow className="hover:bg-transparent">
                            {[
                                t.common.trackingId,
                                t.common.requestTitle,
                                t.requests.type,
                                t.common.businessImpact,
                                t.common.requester,
                                t.form.departmentLabel,
                                t.common.submitted,
                            ].map((column) => (
                                <TableHead key={column} className="h-11 py-0 text-xs font-medium tracking-wide uppercase">
                                    {column}
                                </TableHead>
                            ))}
                            <TableHead className="h-11 py-0 text-end text-xs font-medium tracking-wide uppercase">{t.common.actions}</TableHead>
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
                                <TableCell className="py-3 font-mono text-xs text-muted-foreground">{request.trackingId ?? t.common.draft}</TableCell>
                                <TableCell className="max-w-72 py-3">
                                    <Link
                                        href={requestsRoutes.pages.details(request.id)}
                                        className="block truncate font-medium hover:underline focus-visible:underline focus-visible:outline-none"
                                        title={request.title ?? undefined}
                                    >
                                        {request.title || t.common.untitledRequest}
                                    </Link>
                                </TableCell>
                                <TableCell className="py-3">
                                    <RequestTypeLabel type={request.type} />
                                </TableCell>
                                <TableCell className="py-3">
                                    <BusinessImpactBadge impact={request.businessImpact} />
                                </TableCell>
                                <TableCell className="py-3">
                                    <UserChip name={request.requester.name || request.requester.email} />
                                </TableCell>
                                <TableCell className="py-3 text-muted-foreground">{request.department.name}</TableCell>
                                <TableCell className="py-3 tabular-nums" title={dayjs(request.submittedAt ?? request.createdAt).format(appConfig.formatter.dateTime)}>
                                    {dayjs(request.submittedAt ?? request.createdAt).locale(locale).fromNow()}
                                </TableCell>
                                <TableCell className="py-3">
                                    <div className="flex items-center justify-end gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() => openDecision(request, 'rejected')}
                                        >
                                            <CircleX /> {t.approvals.reject}
                                        </Button>
                                        <Button
                                            size="sm"
                                            className="bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-600"
                                            onClick={() => openDecision(request, 'approved')}
                                        >
                                            <CircleCheck /> {t.approvals.approve}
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
            <header className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.approvals.title}</h1>
                <p className="text-sm text-pretty text-muted-foreground">{t.approvals.description}</p>
            </header>

            <section aria-label="Pending approvals" className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
                    <h2 className="text-sm font-bold">{t.approvals.pendingHeading}</h2>
                    <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 tabular-nums dark:text-amber-400">
                        {showLoader ? '…' : requests.length}
                    </span>
                </div>
                {renderContent()}
            </section>

            <ApprovalDecisionDialog target={target} onClose={() => setTarget(null)} />
        </div>
    );
}
