'use client';

import type { JSX } from 'react';

import WorkflowRoleView from '@/features/requests/components/workflow/WorkflowRoleView';

import { releaseRole } from '../constants/releaseRole';

type ReleaseQueuesProps = {
    stageId?: string;
};

export default function ReleaseQueues({ stageId }: ReleaseQueuesProps): JSX.Element {
    return <WorkflowRoleView role={releaseRole} stageId={stageId} />;
}
