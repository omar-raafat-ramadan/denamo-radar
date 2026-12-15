'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import { ArrowRight, History } from 'lucide-react';

import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';

import useFetchRequestHistory from '../../hooks/useFetchRequestHistory';
import type { RequestDetails } from '../../types/RequestDetails';
import { RequestStatusBadge } from '../RequestBadges';

import RequestDetailsSection from './RequestDetailsSection';

export default function RequestDecisionHistory({ request }: { request: RequestDetails }): JSX.Element | null {
    const { t } = useLocale();
    const { history, isLoading } = useFetchRequestHistory(request.id);

    return (
        <RequestDetailsSection title={t.details.activityHistory} icon={History}>

            {isLoading ? (
                <p className="text-xs text-muted-foreground">{t.details.loadingHistory}</p>
            ) : history.length === 0 ? (
                <p className="text-xs text-muted-foreground">{t.details.noHistory}</p>
            ) : (
                <ol className="flex flex-col gap-3">
                    {history.map((entry) => (
                        <li key={entry.id} className="flex flex-col gap-1 border-l-2 border-primary/30 pl-3 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-medium">{entry.action.replace(/_/g, ' ')}</span>
                                <span className="text-xs text-muted-foreground tabular-nums">
                                    {dayjs(entry.createdAt).format(appConfig.formatter.dateTime)}
                                </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {entry.fromStatus && (
                                    <>
                                        <RequestStatusBadge status={entry.fromStatus} />
                                        <ArrowRight className="size-3 text-muted-foreground" />
                                    </>
                                )}
                                <RequestStatusBadge status={entry.toStatus} />
                            </div>
                            <span className="text-xs text-muted-foreground">
                                By {entry.actor.name ? `${entry.actor.name} (${entry.actor.email})` : entry.actor.email}
                            </span>
                            {entry.comment && <p className="mt-0.5 text-xs text-muted-foreground">{entry.comment}</p>}
                        </li>
                    ))}
                </ol>
            )}
        </RequestDetailsSection>
    );
}
