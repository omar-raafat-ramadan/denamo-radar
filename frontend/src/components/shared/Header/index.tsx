'use client';

import type { JSX } from 'react';

import HStack from '@/components/layout/HStack';
import Breadcrumb from '@/components/ui/Breadcrumb';
import type { BreadcrumbItem } from '@/components/ui/Breadcrumb/types/BreadcrumbItem';
import { Separator } from '@/components/ui/Separator';
import { SidebarTrigger } from '@/components/ui/Sidebar';
import Text from '@/components/ui/Text';
import useAuth from '@/modules/auth/hooks/useAuth';

type HeaderProps = {
    breadcrumbItems: BreadcrumbItem[];
};

export default function Header({ breadcrumbItems }: HeaderProps): JSX.Element {
    const { user } = useAuth();

    return (
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 sm:h-16">
            <HStack justify="between" className="w-full min-w-0 px-2 sm:px-3">
                <HStack justify="start" className="min-w-0 flex-1 gap-1 sm:gap-2">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="mr-1 hidden h-4 sm:block sm:mr-2" />
                    <div className="min-w-0 overflow-hidden">
                        <Breadcrumb items={breadcrumbItems} />
                    </div>
                </HStack>
                {user ? (
                    <HStack gap={2} alignItems="center" className="shrink-0">
                        <Text className="hidden max-w-[180px] truncate text-sm text-muted-foreground sm:block">
                            {user.email}
                        </Text>
                    </HStack>
                ) : null}
            </HStack>
        </header>
    );
}
