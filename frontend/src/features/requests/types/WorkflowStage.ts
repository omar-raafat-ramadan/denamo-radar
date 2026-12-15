import type { LucideIcon } from 'lucide-react';

import type { Tone } from '@/components/types/Tone';
import type { Request, RequestStatus } from './Request';
import type { RequestDecisionAction, RequestDetails } from './RequestDetails';

export type WorkflowStageId =
    | 'triage'
    | 'assessment'
    | 'prioritization'
    | 'readiness'
    | 'development'
    | 'qa'
    | 'uat'
    | 'release'
    | 'closure';

/** Raw values of a stage form. Files are `File[]`, dates are `Date`, checklists are `string[]`. */
export type WorkflowValues = Record<string, unknown>;

/** What each stage has already recorded for one request (kept in memory until the API exists). */
export type WorkflowStageData = Partial<Record<WorkflowStageId, WorkflowValues>>;

export type WorkflowContext = {
    request: Request;
    details: RequestDetails | null;
    data: WorkflowStageData;
};

export type WorkflowOwner = 'requester' | 'hod' | 'tech' | 'analyst' | 'dev' | 'qa';

export type WorkflowOption = { id: string; label: string };

export type WorkflowChoice = {
    value: string;
    label: string;
    description?: string;
    icon?: LucideIcon;
    tone?: Tone;
};

export type WorkflowCondition = (values: WorkflowValues, context: WorkflowContext) => boolean;

type WorkflowFieldBase = {
    name: string;
    label: string;
    description?: string;
    /** `true` always, or a condition for "required if…" fields. */
    required?: boolean | WorkflowCondition;
    /** Hides the field (and skips its validation) while the condition is false. */
    showWhen?: WorkflowCondition;
    /** Defaults to half width for short inputs and full width for everything else. */
    width?: 'full' | 'half';
};

export type WorkflowField = WorkflowFieldBase &
    (
        | { kind: 'radio'; choices: WorkflowChoice[] | ((context: WorkflowContext) => WorkflowChoice[]); variant?: 'card' | 'pill'; defaultValue?: string }
        | { kind: 'select'; options: WorkflowOption[] | ((context: WorkflowContext) => WorkflowOption[]); placeholder: string }
        | { kind: 'combobox'; options: WorkflowOption[] | ((context: WorkflowContext) => WorkflowOption[]); placeholder: string; emptyMessage: string }
        | { kind: 'textarea'; rows?: number; placeholder?: string }
        | { kind: 'text'; placeholder?: string; inputType?: 'text' | 'url' }
        | { kind: 'number'; placeholder?: string; min?: number; suffixText?: string }
        | { kind: 'date'; placeholder: string; showTime?: boolean }
        | { kind: 'checkbox'; checkboxLabel: string }
        | { kind: 'checklist'; items: string[] | ((context: WorkflowContext) => string[]); requireAll?: boolean | WorkflowCondition }
        | { kind: 'list'; itemLabel: string; placeholder?: string }
        | { kind: 'file'; title: string }
        | { kind: 'readonly'; value: (context: WorkflowContext) => string }
    );

export type WorkflowOutcome = {
    status: RequestStatus;
    owner: WorkflowOwner;
    action: RequestDecisionAction;
    /** Label of the submit button, e.g. "Proceed to assessment". */
    label: string;
    tone: 'primary' | 'success' | 'danger';
    /** Saved in the decision history. */
    comment: string | null;
    /** Shown instead of the status change when the status stays the same. */
    hint?: string;
};

export type WorkflowStage = {
    id: WorkflowStageId;
    /** User story id from the product spec, e.g. "US-10". */
    storyId: string;
    title: string;
    /** Short name used in the sidebar and the pipeline. */
    navTitle: string;
    description: string;
    /** Role shown next to the decision in the request history. */
    actorRole: string;
    icon: LucideIcon;
    tone: Tone;
    /** Label of the row button, e.g. "Triage". */
    actionLabel: string;
    queueTitle: string;
    emptyDescription: string;
    isInQueue: (request: Request, data: WorkflowStageData) => boolean;
    fields: WorkflowField[];
    defaults?: (context: WorkflowContext) => WorkflowValues;
    /** Cross-field rules that `required`/`showWhen` can't express. Keys are field names. */
    validate?: (values: WorkflowValues, context: WorkflowContext) => Record<string, string>;
    resolve: (values: WorkflowValues, context: WorkflowContext) => WorkflowOutcome | null;
    /** Submit button label while no outcome is chosen yet. */
    idleLabel: string;
    attachmentCategory?: 'evidence' | 'supporting';
    applyToDetails?: (details: RequestDetails, values: WorkflowValues) => RequestDetails;
};

export type WorkflowStageRequestBody = {
    stageId: WorkflowStageId;
    values: WorkflowValues;
};

/** A request together with what the workflow stages recorded for it, used to build each role's queues. */
export type WorkflowRequest = Request & {
    workflowData: WorkflowStageData;
};
