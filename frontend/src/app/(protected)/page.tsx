import type { JSX } from 'react';

import PageLead from '@/components/shared/PageLead';
import Card from '@/components/ui/Card';
import Text from '@/components/ui/Text';
import DefaultLayout from '@/layouts/DefaultLayout';
import { Permission } from '@/modules/auth/enums/Permission';
import PermissionGuard from '@/modules/auth/routes/PermissionGuard';

export default function HomePage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'home', title: 'Home' }]}>
            <div className="flex min-w-0 flex-col gap-6">
                <PageLead title="Home" />
                <div className="grid grid-cols-1 gap-4 px-4 pb-6 sm:px-6 md:grid-cols-2 xl:grid-cols-3">
                    <PermissionGuard permission={Permission.REQUESTS_CREATE} fallback={null}>
                        <Card
                            title="Requests"
                            description="Create and track department requests."
                            content={<Text color="muted-foreground">Coming soon</Text>}
                        />
                    </PermissionGuard>
                    <PermissionGuard permission={Permission.REQUESTS_APPROVE_BUSINESS} fallback={null}>
                        <Card
                            title="Approvals"
                            description="Review and act on pending workflows."
                            content={<Text color="muted-foreground">Coming soon</Text>}
                        />
                    </PermissionGuard>
                    <Card
                        className="md:col-span-2 xl:col-span-1"
                        title="Notifications"
                        description="Stay updated on status changes."
                        content={<Text color="muted-foreground">Coming soon</Text>}
                    />
                </div>
            </div>
        </DefaultLayout>
    );
}
