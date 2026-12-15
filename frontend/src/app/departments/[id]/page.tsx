import type { JSX } from 'react';

import DepartmentDetailsView from '@/features/departments/components/DepartmentDetailsView';
import { departmentsRoutes } from '@/features/departments/routes/departmentsRoutes';
import DefaultLayout from '@/layouts/DefaultLayout';

export default async function DepartmentDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<JSX.Element> {
    const { id } = await params;

    return (
        <DefaultLayout
            breadcrumbItems={[
                { id: 'departments', title: 'Departments', link: departmentsRoutes.pages.list() },
                { id: 'details', title: 'Department details' },
            ]}
        >
            <DepartmentDetailsView id={id} />
        </DefaultLayout>
    );
}
