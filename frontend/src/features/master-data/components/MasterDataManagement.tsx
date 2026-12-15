'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Boxes, MessageSquareWarning } from 'lucide-react';

import { cn } from '@/components/utils';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import GearModulesTab from './GearModulesTab';
import ReasonsTab from './ReasonsTab';

type MasterDataTab = 'gear-modules' | 'reasons';

export default function MasterDataManagement(): JSX.Element {
    const { t } = useLocale();
    const { hasPermission } = usePermission();
    const canManage = hasPermission(Permission.MASTER_DATA_MANAGE);
    const [activeTab, setActiveTab] = useState<MasterDataTab>('gear-modules');

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.pages.masterDataTitle}</h1>
                <p className="text-sm text-pretty text-muted-foreground">{t.pages.masterDataDesc}</p>
            </header>

            <div className="flex flex-col gap-4">
                <div className="flex w-fit gap-2 rounded-lg bg-muted p-1">
                    <button
                        type="button"
                        onClick={() => setActiveTab('gear-modules')}
                        className={cn(
                            'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                            activeTab === 'gear-modules'
                                ? 'bg-background text-foreground shadow-xs'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <Boxes className="size-4" /> {t.pages.gearModules}
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('reasons')}
                        className={cn(
                            'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                            activeTab === 'reasons'
                                ? 'bg-background text-foreground shadow-xs'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <MessageSquareWarning className="size-4" /> {t.pages.decisionReasons}
                    </button>
                </div>

                {activeTab === 'gear-modules' && <GearModulesTab canManage={canManage} />}
                {activeTab === 'reasons' && <ReasonsTab canManage={canManage} />}
            </div>
        </div>
    );
}
