'use client';

import type { JSX } from 'react';

import LanguageSwitcher from '@/components/shared/LanguageSwitcher';
import Breadcrumb from '@/components/ui/Breadcrumb';
import type { BreadcrumbItem } from '@/components/ui/Breadcrumb/types/BreadcrumbItem';
import { Separator } from '@/components/ui/Separator';
import { SidebarTrigger } from '@/components/ui/Sidebar';
import Text from '@/components/ui/Text';
import NotificationBell from '@/features/notifications/components/NotificationBell';
import useAuth from '@/modules/auth/hooks/useAuth';

type HeaderProps = {
    breadcrumbItems: BreadcrumbItem[];
};

export default function Header({ breadcrumbItems }: HeaderProps): JSX.Element {
    const { user } = useAuth();

    return (
        <header className="flex h-14 w-full shrink-0 items-center border-b border-border/60 sm:h-16">
            <div className="flex w-full min-w-0 items-center justify-between gap-2 px-2 sm:px-4">
                <div className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="me-1 hidden h-4 sm:me-2 sm:block" />
                    <div className="min-w-0 overflow-hidden">
                        <Breadcrumb items={breadcrumbItems} />
                    </div>
                </div>
                <div className="ms-auto flex shrink-0 items-center gap-2">
                    <LanguageSwitcher />
                    {user ? (
                        <>
                            <Text className="hidden max-w-[220px] truncate text-sm text-muted-foreground sm:block">
                                {user.email}
                            </Text>
                            <NotificationBell />
                        </>
                    ) : null}
                </div>
            </div>
        </header>
    );
}
