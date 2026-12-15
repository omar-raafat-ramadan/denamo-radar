import { Rocket } from 'lucide-react';

import type { WorkflowRole } from '@/features/requests/types/WorkflowRole';

import { releaseRoutes } from '../routes/releaseRoutes';

import { releaseStages } from './releaseStages';

export const releaseRole: WorkflowRole = {
    id: 'release',
    title: 'Release',
    description: 'Authorize and record production deployments, then verify them in production and close the request.',
    icon: Rocket,
    stages: releaseStages,
    href: releaseRoutes.pages.queues,
};
