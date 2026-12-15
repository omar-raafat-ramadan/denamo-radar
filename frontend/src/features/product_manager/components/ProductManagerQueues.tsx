'use client';

import type { JSX } from 'react';

import WorkflowRoleView from '@/features/requests/components/workflow/WorkflowRoleView';

import { productManagerRole } from '../constants/productManagerRole';

type ProductManagerQueuesProps = {
    stageId?: string;
};

export default function ProductManagerQueues({ stageId }: ProductManagerQueuesProps): JSX.Element {
    return <WorkflowRoleView role={productManagerRole} stageId={stageId} />;
}
