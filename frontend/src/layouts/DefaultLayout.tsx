import type { JSX, ReactNode } from 'react';

import AppSidebar from '@/components/shared/AppSidebar';
import Header from '@/components/shared/Header';
import type { BreadcrumbItem } from '@/components/ui/Breadcrumb/types/BreadcrumbItem';
import { SidebarInset, SidebarProvider } from '@/components/ui/Sidebar';
import { cn } from '@/components/utils';

type DefaultLayoutProps = {
    children: ReactNode;
    breadcrumbItems?: BreadcrumbItem[];
    /** Full-viewport overlay mode for focused flows (no sidebar chrome). */
    cover?: boolean;
    className?: string;
};

/**
 * Application shell — sidebar, header, and scrollable content.
 * Route-level AuthGuard wraps protected pages; this layout renders the shell only.
 */
export default function DefaultLayout({
    children,
    breadcrumbItems = [],
    cover = false,
    className,
}: DefaultLayoutProps): JSX.Element {
    if (cover) {
        return (
            <div className="flex min-h-dvh w-full flex-col bg-background">
                <div className={cn('flex min-h-0 flex-1 flex-col overflow-auto', className)}>{children}</div>
            </div>
        );
    }

    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="flex min-h-dvh min-w-0 flex-1 flex-col overflow-hidden">
                <Header breadcrumbItems={breadcrumbItems} />
                <div className={cn('flex min-h-0 min-w-0 flex-1 flex-col overflow-auto', className)}>{children}</div>
            </SidebarInset>
        </SidebarProvider>
    );
}
