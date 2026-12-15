import type { JSX } from 'react';

import dayjs from 'dayjs';
import type { LucideIcon } from 'lucide-react';
import { ArrowRightLeft, CircleCheck, CircleX, Rocket, Send, UserCheck, Zap } from 'lucide-react';

import { appConfig } from '@/config/appConfig';
import { TimelineCardItem, TimelineCardList } from '@/components/ui/TimelineCard';
import { cn } from '@/components/utils';

import type { RequestDecision, RequestDecisionAction } from '../../types/RequestDetails';
import { RequestStatusBadge } from '../RequestBadges';

const actionOptions: Record<RequestDecisionAction, { label: string; icon: LucideIcon; iconClassName: string }> = {
    submitted: { label: 'Submitted', icon: Send, iconClassName: 'text-primary' },
    approved: { label: 'Approved', icon: CircleCheck, iconClassName: 'text-green-600 dark:text-green-400' },
    rejected: { label: 'Rejected', icon: CircleX, iconClassName: 'text-destructive' },
    expedited: { label: 'Expedited', icon: Zap, iconClassName: 'text-orange-600 dark:text-orange-400' },
    assigned: { label: 'Assigned', icon: UserCheck, iconClassName: 'text-sky-600 dark:text-sky-400' },
    status_changed: { label: 'Status changed', icon: ArrowRightLeft, iconClassName: 'text-violet-600 dark:text-violet-400' },
    released: { label: 'Released', icon: Rocket, iconClassName: 'text-green-600 dark:text-green-400' },
};

export default function RequestDecisionHistory({ decisions }: { decisions: RequestDecision[] }): JSX.Element {
    if (decisions.length === 0) {
        return <p className="text-sm text-muted-foreground">No decisions yet. Activity appears here once the request is submitted.</p>;
    }

    return (
        <TimelineCardList className="space-y-3">
            {decisions.map((decision) => {
                const { label, icon: Icon, iconClassName } = actionOptions[decision.action];
                return (
                    <TimelineCardItem
                        key={decision.id}
                        icon={<Icon className={cn('size-4', iconClassName)} aria-hidden />}
                        title={
                            <span className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-medium">{label}</span>
                                <RequestStatusBadge status={decision.status} />
                            </span>
                        }
                        meta={
                            <span className="block text-xs text-muted-foreground">
                                {decision.actor.name} · {decision.actor.role} ·{' '}
                                <time dateTime={decision.createdAt}>{dayjs(decision.createdAt).format(appConfig.formatter.dateTime)}</time>
                            </span>
                        }
                        description={decision.comment ? <p className="pt-1 text-sm text-pretty">{decision.comment}</p> : undefined}
                    />
                );
            })}
        </TimelineCardList>
    );
}
