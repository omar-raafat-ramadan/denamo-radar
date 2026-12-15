'use client';

import type { JSX } from 'react';

import WorkflowRoleView from '@/features/requests/components/workflow/WorkflowRoleView';

import { developersRole } from '../constants/developersRole';

type DevelopersQueuesProps = {
    stageId?: string;
};

export default function DevelopersQueues({ stageId }: DevelopersQueuesProps): JSX.Element {
    return <WorkflowRoleView role={developersRole} stageId={stageId} />;
}
