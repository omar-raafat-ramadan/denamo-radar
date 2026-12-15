import type { JSX } from 'react';

import ReleaseQueues from '@/features/release/components/ReleaseQueues';
import DefaultLayout from '@/layouts/DefaultLayout';

export default async function ReleasePage({ searchParams }: PageProps<'/release'>): Promise<JSX.Element> {
    const { stage } = await searchParams;

    return (
        <DefaultLayout breadcrumbItems={[{ id: 'release', title: 'Release' }]}>
            <ReleaseQueues stageId={typeof stage === 'string' ? stage : undefined} />
        </DefaultLayout>
    );
}
