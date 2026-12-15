import type { JSX } from 'react';

import QaQueues from '@/features/qa/components/QaQueues';
import DefaultLayout from '@/layouts/DefaultLayout';

export default async function QaPage({ searchParams }: PageProps<'/qa'>): Promise<JSX.Element> {
    const { stage } = await searchParams;

    return (
        <DefaultLayout breadcrumbItems={[{ id: 'qa', title: 'QA' }]}>
            <QaQueues stageId={typeof stage === 'string' ? stage : undefined} />
        </DefaultLayout>
    );
}
