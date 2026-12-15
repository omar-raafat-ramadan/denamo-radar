'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useRouter } from 'next/navigation';

import TableBody from '@/components/ui/Table/components/TableBody';
import TableCell from '@/components/ui/Table/components/TableCell';
import TableHead from '@/components/ui/Table/components/TableHead';
import TableHeader from '@/components/ui/Table/components/TableHeader';
import TableRoot from '@/components/ui/Table/components/TableRoot';
import TableRow from '@/components/ui/Table/components/TableRow';
import UserChip from '@/components/ui/UserChip';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';
import useAuth from '@/modules/auth/hooks/useAuth';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { Request } from '../types/Request';

import RequestActions from './RequestActions';
import { BusinessImpactBadge, RequestStatusBadge, RequestTypeLabel } from './RequestBadges';

dayjs.extend(relativeTime);

const stickyActionClasses =
    'sticky end-0 bg-card shadow-[-8px_0_12px_-10px_rgb(0_0_0/0.25)] group-hover:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))]';

export default function RequestsTable({ requests }: { requests: Request[] }): JSX.Element {
    const router = useRouter();
    const { t, locale } = useLocale();
    const { user } = useAuth();
    const columns = [
        t.common.trackingId,
        t.common.requestTitle,
        t.requests.type,
        t.details.gearModule,
        t.common.businessImpact,
        t.form.departmentLabel,
        t.requests.status,
        t.actions.currentOwner,
        t.actions.createdAt,
        t.actions.updatedAt,
    ];

    return (
        <TableRoot className="min-w-[1280px]">
            <TableHeader className="bg-muted/40">
                <TableRow className="hover:bg-transparent">
                    {columns.map((column) => (
                        <TableHead key={column} className="h-11 py-0 text-xs font-medium tracking-wide uppercase">
                            {column}
                        </TableHead>
                    ))}
                    <TableHead
                        className={cn(
                            'h-11 py-0 text-end text-xs font-medium tracking-wide uppercase',
                            stickyActionClasses,
                            'bg-[color-mix(in_oklab,var(--muted)_40%,var(--card))]'
                        )}
                    >
                        {t.common.actions}
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {requests.map((request) => {
                    const moduleLabel = request.gearModule
                        ? request.gearModule.isOther && request.gearModuleOther
                            ? `${request.gearModule.name} · ${request.gearModuleOther}`
                            : request.gearModule.name
                        : '—';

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
                                <span className="block truncate font-medium" title={request.title ?? 'Untitled draft'}>
                                    {request.title || 'Untitled draft'}
                                </span>
                            </TableCell>
                            <TableCell className="py-3">
                                <RequestTypeLabel type={request.type} />
                            </TableCell>
                            <TableCell className="py-3">{moduleLabel}</TableCell>
                            <TableCell className="py-3">
                                <BusinessImpactBadge impact={request.businessImpact} />
                            </TableCell>
                            <TableCell className="py-3 text-muted-foreground">{request.department.name}</TableCell>
                            <TableCell className="py-3">
                                <RequestStatusBadge status={request.status} />
                            </TableCell>
                            <TableCell className="py-3">
                                {request.currentOwner ? (
                                    <UserChip
                                        name={request.currentOwner.name || request.currentOwner.email}
                                        suffix={request.currentOwner.id === user?.id ? '(you)' : undefined}
                                    />
                                ) : (
                                    <span className="text-xs text-muted-foreground">Unassigned</span>
                                )}
                            </TableCell>
                            <TableCell className="py-3 text-muted-foreground tabular-nums">
                                {dayjs(request.createdAt).format(appConfig.formatter.date)}
                            </TableCell>
                            <TableCell className="py-3 tabular-nums" title={dayjs(request.updatedAt).format(appConfig.formatter.dateTime)}>
                                {dayjs(request.updatedAt).locale(locale).fromNow()}
                            </TableCell>
                            <TableCell className={cn('py-3', stickyActionClasses)}>
                                <RequestActions request={request} />
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </TableRoot>
    );
}
