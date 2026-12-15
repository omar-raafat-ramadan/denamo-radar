import type { JSX } from 'react';

import UsersList from '@/features/users/components/UsersList';
import DefaultLayout from '@/layouts/DefaultLayout';

export default function UsersPage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'users', title: 'Users' }]}>
            <UsersList />
        </DefaultLayout>
    );
}
