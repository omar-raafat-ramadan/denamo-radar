import { Code } from 'lucide-react';

import type { WorkflowRole } from '@/features/requests/types/WorkflowRole';

import { developersRoutes } from '../routes/developersRoutes';

import { developersStages } from './developersStages';

export const developersRole: WorkflowRole = {
    id: 'developers',
    title: 'Developers',
    description: 'Assess technical scope and effort, then build and hand finished work over to QA.',
    icon: Code,
    stages: developersStages,
    href: developersRoutes.pages.queues,
};
