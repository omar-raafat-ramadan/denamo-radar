import type { LucideIcon } from 'lucide-react';

import type { WorkflowStage, WorkflowStageId } from './WorkflowStage';

/** A workflow screen (Product Manager, Developers, QA, Release). Each one is defined in its own feature. */
export type WorkflowRole = {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    /** Stages this role works on, in the order they appear as tabs. */
    stages: WorkflowStage[];
    /** Page URL of this role, optionally opened on one of its stages. */
    href: (stageId?: WorkflowStageId) => string;
};
