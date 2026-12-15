import type { JSX } from 'react';

import DevelopersQueues from '@/features/developers/components/DevelopersQueues';
import DefaultLayout from '@/layouts/DefaultLayout';

export default async function DevelopersPage({ searchParams }: PageProps<'/developers'>): Promise<JSX.Element> {
    const { stage } = await searchParams;

    return (
        <DefaultLayout breadcrumbItems={[{ id: 'developers', title: 'Developers' }]}>
            <DevelopersQueues stageId={typeof stage === 'string' ? stage : undefined} />
        </DefaultLayout>
    );
}
