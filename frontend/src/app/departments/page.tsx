import type { JSX } from 'react';

import DepartmentsList from '@/features/departments/components/DepartmentsList';
import DefaultLayout from '@/layouts/DefaultLayout';

export default function DepartmentsPage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'departments', title: 'Departments' }]}>
            <DepartmentsList />
        </DefaultLayout>
    );
}
