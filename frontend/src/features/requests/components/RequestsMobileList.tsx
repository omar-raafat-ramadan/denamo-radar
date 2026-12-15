'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import Link from 'next/link';

import UserChip from '@/components/ui/UserChip';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { Request } from '../types/Request';

import RequestActions from './RequestActions';
import { BusinessImpactBadge, RequestStatusBadge, RequestTypeLabel } from './RequestBadges';

dayjs.extend(relativeTime);

export default function RequestsMobileList({ requests }: { requests: Request[] }): JSX.Element {
    return (
        <ul className="divide-y">
            {requests.map((request) => (
                <li key={request.id} className="relative flex flex-col gap-3 p-4 transition-colors hover:bg-muted/40">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <span className="font-mono text-xs text-muted-foreground">{request.trackingId ?? 'DRAFT'}</span>
                            <Link
                                href={requestsRoutes.pages.details(request.id)}
                                className="mt-0.5 block leading-snug font-medium after:absolute after:inset-0 focus-visible:underline focus-visible:outline-none"
                            >
                                {request.title || 'Untitled draft'}
                            </Link>
                        </div>
                        <div className="relative z-10 -me-2 -mt-1 shrink-0">
                            <RequestActions request={request} />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <RequestStatusBadge status={request.status} />
                        <BusinessImpactBadge impact={request.businessImpact} />
                    </div>

                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        <div className="min-w-0">
                            <dt className="text-xs text-muted-foreground">Type</dt>
                            <dd className="mt-0.5">
                                <RequestTypeLabel type={request.type} />
                            </dd>
                        </div>
                        <div className="min-w-0">
                            <dt className="text-xs text-muted-foreground">Module · Department</dt>
                            <dd className="mt-1 truncate">
                                {request.gearModule?.name ?? '—'} · {request.department.name}
                            </dd>
                        </div>
                        <div className="min-w-0">
                            <dt className="text-xs text-muted-foreground">Current owner</dt>
                            <dd className="mt-0.5">
                                {request.currentOwner ? (
                                    <UserChip name={request.currentOwner.name || request.currentOwner.email} />
                                ) : (
                                    <span className="text-xs text-muted-foreground">Unassigned</span>
                                )}
                            </dd>
                        </div>
                        <div className="min-w-0">
                            <dt className="text-xs text-muted-foreground">Updated</dt>
                            <dd className="mt-1">{dayjs(request.updatedAt).fromNow()}</dd>
                        </div>
                    </dl>
                </li>
            ))}
        </ul>
    );
}
