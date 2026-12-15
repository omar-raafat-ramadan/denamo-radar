import type { JSX } from 'react';

import ProductManagerQueues from '@/features/product_manager/components/ProductManagerQueues';
import DefaultLayout from '@/layouts/DefaultLayout';

export default async function ProductManagerPage({ searchParams }: PageProps<'/product-manager'>): Promise<JSX.Element> {
    const { stage } = await searchParams;

    return (
        <DefaultLayout breadcrumbItems={[{ id: 'product', title: 'Product Manager' }]}>
            <ProductManagerQueues stageId={typeof stage === 'string' ? stage : undefined} />
        </DefaultLayout>
    );
}
