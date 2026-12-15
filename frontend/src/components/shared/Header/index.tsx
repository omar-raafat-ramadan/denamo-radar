'use client';

import type { JSX } from 'react';

import HStack from '@/components/layout/HStack';
import Breadcrumb from '@/components/ui/Breadcrumb';
import type { BreadcrumbItem } from '@/components/ui/Breadcrumb/types/BreadcrumbItem';
import { Separator } from '@/components/ui/Separator';
import { SidebarTrigger } from '@/components/ui/Sidebar';

type HeaderProps = {
    breadcrumbItems: BreadcrumbItem[];
};

export default function Header({ breadcrumbItems }: HeaderProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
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
            </HStack>
        </header>
    );
}
