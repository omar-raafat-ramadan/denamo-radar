import type { JSX } from 'react';

import { Building2, UserRound } from 'lucide-react';

import type { Request } from '../types/Request';

import { BusinessImpactBadge, RequestTypeLabel } from './RequestBadges';

/** Compact summary of a request, shown at the top of decision dialogs. */
export default function RequestSummaryCard({ request }: { request: Request }): JSX.Element {
    return (
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="font-mono text-xs text-muted-foreground">{request.trackingId}</p>
                    <p className="mt-1 leading-snug font-medium text-pretty">{request.title}</p>
                </div>
                <BusinessImpactBadge impact={request.businessImpact} />
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <RequestTypeLabel type={request.type} />
                <span className="inline-flex items-center gap-1.5">
                    <UserRound className="size-3.5" aria-hidden />
                    {request.requester.name}
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <Building2 className="size-3.5" aria-hidden />
                    {request.department}
                </span>
            </div>
        </div>
    );
}
