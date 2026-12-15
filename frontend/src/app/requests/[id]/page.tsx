import type { JSX } from 'react';

import RequestDetailsView from '@/features/requests/components/details/RequestDetailsView';
import DefaultLayout from '@/layouts/DefaultLayout';

export default async function RequestDetailsPage({ params }: PageProps<'/requests/[id]'>): Promise<JSX.Element> {
    const { id } = await params;

    return (
        <DefaultLayout
            breadcrumbItems={[
                { id: 'requests', title: 'My Requests', link: '/' },
                { id: 'details', title: 'Request details' },
            ]}
        >
            <RequestDetailsView id={id} />
        </DefaultLayout>
    );
}
