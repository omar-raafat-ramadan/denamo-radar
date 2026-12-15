import { FlaskConical } from 'lucide-react';

import type { WorkflowRole } from '@/features/requests/types/WorkflowRole';

import { qaRoutes } from '../routes/qaRoutes';

import { qaStages } from './qaStages';

export const qaRole: WorkflowRole = {
    id: 'qa',
    title: 'QA',
    description: 'Verify changes against the acceptance criteria and confirm the business is happy with the result.',
    icon: FlaskConical,
    stages: qaStages,
    href: qaRoutes.pages.queues,
};
