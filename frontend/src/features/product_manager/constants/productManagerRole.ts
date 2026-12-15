import { Compass } from 'lucide-react';

import type { WorkflowRole } from '@/features/requests/types/WorkflowRole';

import { productManagerRoutes } from '../routes/productManagerRoutes';

import { productManagerStages } from './productManagerStages';

export const productManagerRole: WorkflowRole = {
    id: 'product',
    title: 'Product Manager',
    description: 'Triage incoming requests, decide what gets planned and make sure requirements are ready for Engineering.',
    icon: Compass,
    stages: productManagerStages,
    href: productManagerRoutes.pages.queues,
};
