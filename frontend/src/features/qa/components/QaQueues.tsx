'use client';

import type { JSX } from 'react';

import WorkflowRoleView from '@/features/requests/components/workflow/WorkflowRoleView';

import { qaRole } from '../constants/qaRole';

type QaQueuesProps = {
    stageId?: string;
};

export default function QaQueues({ stageId }: QaQueuesProps): JSX.Element {
    return <WorkflowRoleView role={qaRole} stageId={stageId} />;
}
