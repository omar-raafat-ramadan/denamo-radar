import type { JSX } from 'react';

import type { Metadata } from 'next';

import MasterDataManagement from '@/features/master-data/components/MasterDataManagement';
import DefaultLayout from '@/layouts/DefaultLayout';
import { Permission } from '@/modules/auth/enums/Permission';
import PermissionGuard from '@/modules/auth/routes/PermissionGuard';

export const metadata: Metadata = {
    title: 'Master Data',
};

export default function MasterDataPage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'admin', title: 'Admin' }, { id: 'master-data', title: 'Master Data' }]}>
            <PermissionGuard permission={Permission.MASTER_DATA_READ}>
                <MasterDataManagement />
            </PermissionGuard>
        </DefaultLayout>
    );
}
