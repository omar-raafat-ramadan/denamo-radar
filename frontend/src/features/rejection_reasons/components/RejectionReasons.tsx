'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { MessageSquareX, Plus, TriangleAlert } from 'lucide-react';

import PageHeader from '@/components/shared/PageHeader';
import { toneClasses } from '@/components/constants/toneClasses';
import { Button } from '@/components/ui/Button';
import Skeleton from '@/components/ui/Skeleton';
import StateView from '@/components/ui/StateView';
import { cn } from '@/components/utils';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import { reasonTypeOptions, reasonTypes } from '../constants/reasonOptions';
import useFetchReasons from '../hooks/useFetchReasons';

import type { ReasonDialogTarget } from './ReasonDialog';
import ReasonDialog from './ReasonDialog';
import ReasonRow from './ReasonRow';

export default function RejectionReasons(): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { t } = useLocale();
    const { hasPermission } = usePermission();
    const canManage = hasPermission(Permission.MASTER_DATA_MANAGE);
    const { reasons, showLoader, isError, refetch } = useFetchReasons();
    const [target, setTarget] = useState<ReasonDialogTarget | null>(null);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    function renderSections(): JSX.Element {
        if (isError) {
            return (
                <div className="rounded-xl border bg-card">
                    <StateView
                        variant="destructive"
                        icon={<TriangleAlert />}
                        title={t.pages.couldntLoadReasons}
                        description="Something went wrong. Please try again."
                        action={
                            <Button variant="outline" onClick={() => void refetch()}>
                                Try again
                            </Button>
                        }
                    />
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                {reasonTypes.map((type) => {
                    const option = reasonTypeOptions[type];
                    const Icon = option.icon;
                    const items = reasons.filter((reason) => reason.type === type);
                    const activeCount = items.filter((reason) => reason.isActive).length;

                    return (
                        <section key={type} aria-label={option.label} className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                            <div className="flex items-start gap-3 border-b px-4 py-4">
                                <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', toneClasses[option.tone].badge)}>
                                    <Icon className="size-5" />
                                </span>
                                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <h2 className="font-bold">{option.label}</h2>
                                    <p className="text-xs text-pretty text-muted-foreground">
                                        {option.usedWhen} Owned by {option.owner}.
                                    </p>
                                </div>
                                {canManage && (
                                    <Button variant="outline" size="sm" onClick={() => setTarget({ reason: null, type })}>
                                        <Plus /> Add
                                    </Button>
                                )}
                            </div>

                            {showLoader ? (
                                <div className="flex flex-col gap-3 p-4">
                                    {Array.from({ length: 4 }, (_, index) => (
                                        <Skeleton key={index} className="h-8 w-full" />
                                    ))}
                                </div>
                            ) : items.length === 0 ? (
                                <StateView icon={<MessageSquareX />} title={t.pages.noReasons} description={t.pages.reasonsHint} className="py-10" />
                            ) : (
                                <>
                                    <ul className="divide-y">
                                        {items.map((reason) => (
                                            <ReasonRow key={reason.id} reason={reason} onEdit={() => setTarget({ reason, type: reason.type })} />
                                        ))}
                                    </ul>
                                    <p className="border-t bg-muted/30 px-4 py-2 text-xs text-muted-foreground tabular-nums">
                                        {activeCount} of {items.length} active
                                    </p>
                                </>
                            )}
                        </section>
                    );
                })}
            </div>
        );
    }

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <PageHeader
                icon={MessageSquareX}
                title={t.pages.decisionReasons}
                description="The reasons offered when a request is rejected or declined. Inactive reasons are hidden from forms but stay on past decisions."
                action={
                    canManage ? (
                        <Button onClick={() => setTarget({ reason: null, type: 'hod_rejection' })}>
                            <Plus /> Add reason
                        </Button>
                    ) : undefined
                }
            />

            {renderSections()}

            <ReasonDialog target={target} onClose={() => setTarget(null)} />
        </div>
    );
}
