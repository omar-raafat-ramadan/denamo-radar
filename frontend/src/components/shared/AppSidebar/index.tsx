'use client';

import type { JSX } from 'react';

import { ClipboardCheck, ClipboardList, Radar } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ThemeSwitcher } from '@/components/shared/ThemeSwitcher';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from '@/components/ui/Sidebar';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';
import { currentUser } from '@/features/requests/constants/mockRequests';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';

type NavItem = {
    title: string;
    href: string;
    icon: typeof ClipboardList;
    /** Only shown to heads of department. */
    hodOnly?: boolean;
};

const mainNav: NavItem[] = [
    {
        title: 'My Requests',
        href: appConfig.routes.home,
        icon: ClipboardList,
    },
    {
        title: 'Approvals',
        href: requestsRoutes.pages.approvals(),
        icon: ClipboardCheck,
        hodOnly: true,
    },
];

/**
 * Radar application sidebar — shell only.
 * Replace `mainNav` when request/workflow routes land.
 */
export default function AppSidebar(): JSX.Element {
    const pathname = usePathname();

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={appConfig.routes.home}>
                                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                    <Radar className="size-4" />
                                </div>
                                <div className="grid min-w-0 flex-1 text-start text-sm leading-tight">
                                    <span className="truncate font-semibold">{appConfig.appInfo.name}</span>
                                    <span className="truncate text-xs text-muted-foreground">Workspace</span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                    <SidebarMenu>
                        {mainNav.filter((item) => !item.hodOnly || currentUser.isHod).map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
                            return (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
                                        <Link href={item.href} className={cn(isActive && 'font-medium')}>
                                            <Icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <div className="flex items-center justify-end px-2 py-1 group-data-[collapsible=icon]:justify-center">
                    <ThemeSwitcher />
                </div>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
