'use client';

import type { JSX } from 'react';

import type { LucideIcon } from 'lucide-react';
import {
    Building2,
    ClipboardCheck,
    ClipboardList,
    Code2,
    Database,
    FlaskConical,
    Layers,
    Loader2Icon,
    LogOut,
    MessageSquareX,
    Radar,
    Rocket,
    Shield,
    Users,
} from 'lucide-react';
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
import { adminRoutes } from '@/features/admin/routes/adminRoutes';
import { departmentsRoutes } from '@/features/departments/routes/departmentsRoutes';
import { developersRoutes } from '@/features/developers/routes/developersRoutes';
import { masterDataRoutes } from '@/features/master-data/routes/masterDataRoutes';
import { productManagerRoutes } from '@/features/product_manager/routes/productManagerRoutes';
import { qaRoutes } from '@/features/qa/routes/qaRoutes';
import { reasonsRoutes } from '@/features/rejection_reasons/routes/reasonsRoutes';
import { releaseRoutes } from '@/features/release/routes/releaseRoutes';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { usersRoutes } from '@/features/users/routes/usersRoutes';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';
import useAuth from '@/modules/auth/hooks/useAuth';
import useLogout from '@/modules/auth/hooks/useLogout';
import usePermission from '@/modules/auth/hooks/usePermission';

type NavItem = {
    titleKey: keyof ReturnType<typeof useLocale>['t']['nav'];
    href: string;
    icon: LucideIcon;
    requiredPermissions?: Permission[];
};

const mainNav: NavItem[] = [
    {
        titleKey: 'requests',
        href: appConfig.routes.home,
        icon: ClipboardList,
    },
    {
        titleKey: 'approvals',
        href: requestsRoutes.pages.approvals(),
        icon: ClipboardCheck,
        requiredPermissions: [Permission.REQUESTS_APPROVE_BUSINESS, Permission.REQUESTS_READ_DEPARTMENT],
    },
];

const workflowNav: NavItem[] = [
    {
        titleKey: 'productManager',
        href: productManagerRoutes.pages.queues(),
        icon: Layers,
        requiredPermissions: [Permission.REQUESTS_TRIAGE_PRODUCT, Permission.REQUESTS_APPROVE_RELEASE],
    },
    {
        titleKey: 'developers',
        href: developersRoutes.pages.queues(),
        icon: Code2,
        requiredPermissions: [Permission.REQUESTS_ASSESS_TECHNICAL, Permission.REQUESTS_IMPLEMENT],
    },
    {
        titleKey: 'qa',
        href: qaRoutes.pages.queues(),
        icon: FlaskConical,
        requiredPermissions: [Permission.REQUESTS_TEST, Permission.REQUESTS_UAT],
    },
    {
        titleKey: 'release',
        href: releaseRoutes.pages.queues(),
        icon: Rocket,
        requiredPermissions: [
            Permission.REQUESTS_APPROVE_RELEASE,
            Permission.REQUESTS_ASSESS_TECHNICAL,
            Permission.REQUESTS_TRIAGE_PRODUCT,
        ],
    },
];

const masterDataNav: NavItem[] = [
    {
        titleKey: 'departments',
        href: departmentsRoutes.pages.list(),
        icon: Building2,
        requiredPermissions: [Permission.DEPARTMENTS_MANAGE],
    },
    {
        titleKey: 'rejectionReasons',
        href: reasonsRoutes.pages.list(),
        icon: MessageSquareX,
        requiredPermissions: [Permission.MASTER_DATA_MANAGE],
    },
    {
        titleKey: 'gearModules',
        href: masterDataRoutes.pages.admin(),
        icon: Database,
        requiredPermissions: [Permission.MASTER_DATA_MANAGE],
    },
    {
        titleKey: 'users',
        href: usersRoutes.pages.list(),
        icon: Users,
        requiredPermissions: [Permission.USERS_READ, Permission.USERS_MANAGE],
    },
    {
        titleKey: 'rolesPermissions',
        href: adminRoutes.pages.roles(),
        icon: Shield,
        requiredPermissions: [Permission.ROLES_READ, Permission.ROLES_MANAGE],
    },
];

export default function AppSidebar(): JSX.Element {
    const pathname = usePathname();
    const { user } = useAuth();
    const { hasAnyPermission } = usePermission();
    const { logout, isLoggingOut, t: authT } = useLogout();
    const { t, isRtl } = useLocale();

    const canSee = (item: NavItem): boolean => {
        if (!item.requiredPermissions || item.requiredPermissions.length === 0) return true;
        return hasAnyPermission(item.requiredPermissions);
    };

    const visibleMain = mainNav.filter(canSee);
    const visibleWorkflow = workflowNav.filter(canSee);
    const visibleMasterData = masterDataNav.filter(canSee);

    return (
        <Sidebar collapsible="icon" side={isRtl ? 'right' : 'left'}>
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
                                    <span className="truncate text-xs text-muted-foreground">
                                        {user?.department?.name ?? 'Workspace'}
                                    </span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>{t.nav.navigation}</SidebarGroupLabel>
                    <SidebarMenu>
                        {visibleMain.map((item) => {
                            const Icon = item.icon;
                            const label = t.nav[item.titleKey];
                            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
                            return (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton asChild isActive={isActive} tooltip={label}>
                                        <Link href={item.href} className={cn(isActive && 'font-medium')}>
                                            <Icon />
                                            <span>{label}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>

                {visibleWorkflow.length > 0 && (
                    <SidebarGroup>
                        <SidebarGroupLabel>{t.nav.workflow}</SidebarGroupLabel>
                        <SidebarMenu>
                            {visibleWorkflow.map((item) => {
                                const Icon = item.icon;
                                const label = t.nav[item.titleKey];
                                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton asChild isActive={isActive} tooltip={label}>
                                            <Link href={item.href} className={cn(isActive && 'font-medium')}>
                                                <Icon />
                                                <span>{label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroup>
                )}

                {visibleMasterData.length > 0 && (
                    <SidebarGroup>
                        <SidebarGroupLabel>{t.nav.masterData}</SidebarGroupLabel>
                        <SidebarMenu>
                            {visibleMasterData.map((item) => {
                                const Icon = item.icon;
                                const label = t.nav[item.titleKey];
                                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton asChild isActive={isActive} tooltip={label}>
                                            <Link href={item.href} className={cn(isActive && 'font-medium')}>
                                                <Icon />
                                                <span>{label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroup>
                )}
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border/80 p-3">
                {user && (
                    <div className="mb-2 flex flex-col px-1 group-data-[collapsible=icon]:hidden">
                        <span className="truncate text-xs font-semibold">{user.name || user.email}</span>
                        <span className="truncate text-[11px] text-muted-foreground">{user.role.replace(/_/g, ' ')}</span>
                    </div>
                )}
                <div className="flex items-center justify-between gap-2 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:justify-center">
                    <SidebarMenu className="flex-1">
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                type="button"
                                size="default"
                                tooltip={authT.logout.action}
                                disabled={isLoggingOut}
                                onClick={() => {
                                    void logout();
                                }}
                                className="h-10 justify-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 text-sm font-semibold text-red-700 shadow-xs transition-colors hover:border-red-300 hover:bg-red-100 hover:text-red-800 active:bg-red-200/70 dark:border-red-900/60 dark:bg-red-950/50 dark:text-white dark:hover:border-red-800 dark:hover:bg-red-950/80 dark:hover:text-white group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                            >
                                {isLoggingOut ? (
                                    <Loader2Icon className="size-4 shrink-0 animate-spin" />
                                ) : (
                                    <LogOut className="size-4 shrink-0" />
                                )}
                                <span className="truncate">{authT.logout.action}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                    <ThemeSwitcher />
                </div>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
