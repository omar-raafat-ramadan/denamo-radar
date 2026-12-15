import type { JSX } from 'react';

import type { Metadata } from 'next';

import RolesManagement from '@/features/admin/components/RolesManagement';
import DefaultLayout from '@/layouts/DefaultLayout';
import { Permission } from '@/modules/auth/enums/Permission';
import PermissionGuard from '@/modules/auth/routes/PermissionGuard';

export const metadata: Metadata = {
    title: 'Roles & Permissions',
};

export default function RolesPage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'admin', title: 'Admin' }, { id: 'roles', title: 'Roles & Permissions' }]}>
            <PermissionGuard permission={Permission.ROLES_READ}>
                <RolesManagement />
            </PermissionGuard>
        </DefaultLayout>
    );
}
