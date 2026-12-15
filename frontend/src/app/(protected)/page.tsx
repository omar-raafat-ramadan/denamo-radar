import type { JSX } from 'react';

import MyRequests from '@/features/requests/components/MyRequests';
import DefaultLayout from '@/layouts/DefaultLayout';

export default function HomePage(): JSX.Element {
    return (
        <DefaultLayout breadcrumbItems={[{ id: 'home', title: 'My Requests' }]}>
            <MyRequests />
        </DefaultLayout>
    );
}
