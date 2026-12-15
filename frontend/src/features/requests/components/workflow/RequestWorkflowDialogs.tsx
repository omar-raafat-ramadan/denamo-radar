'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import TextInput from '@/components/ui/TextInput';
import { useUsers } from '@/features/admin/hooks/useAdmin';
import { useGearModules, useReasons } from '@/features/master-data/hooks/useMasterData';
import { Permission } from '@/modules/auth/enums/Permission';
import { UserRole } from '@/modules/auth/enums/UserRole';
import usePermission from '@/modules/auth/hooks/usePermission';

import { useRequestWorkflowActions } from '../../hooks/useRequestWorkflowActions';
import type {
    DevelopmentPlanType,
    PrioritizationDecision,
    Request,
    RequestPriority,
    TechnicalSeverity,
} from '../../types/Request';
import type { RequestDetails } from '../../types/RequestDetails';

export type WorkflowModalType =
    | 'triage'
    | 'decline'
    | 'assess'
    | 'prioritize'
    | 'finalize-requirements'
    | 'schedule-development'
    | 'complete-development'
    | 'qa-pass'
    | 'qa-fail'
    | 'uat-approve'
    | 'uat-reject'
    | 'release-approve'
    | 'record-release'
    | 'close-request'
    | null;

type RequestWorkflowDialogsProps = {
    request: Request | RequestDetails;
    activeModal: WorkflowModalType;
    onClose: () => void;
};

const SEVERITY_OPTIONS: TechnicalSeverity[] = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
const PRIORITY_OPTIONS: RequestPriority[] = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

export default function RequestWorkflowDialogs({
    request,
    activeModal,
    onClose,
}: RequestWorkflowDialogsProps): JSX.Element {
    const actions = useRequestWorkflowActions(request.id);
    const { hasPermission } = usePermission();
    const { gearModules } = useGearModules(false, activeModal === 'triage');
    const declineReasonType = request.type === 'FEATURE' ? 'FEATURE_DECLINE' : 'DEFECT_DECLINE';
    const { reasons: declineReasons } = useReasons(
        { type: declineReasonType },
        activeModal === 'decline' || activeModal === 'prioritize'
    );
    const canReadUsers = hasPermission(Permission.USERS_READ);
    const { users } = useUsers({ isActive: true }, activeModal === 'schedule-development' && canReadUsers);
    const developers = users.filter((u) =>
        [UserRole.DEVELOPER, UserRole.ENGINEERING_MANAGER, UserRole.ADMIN].includes(u.role)
    );

    const detail = request as Partial<RequestDetails>;

    // Triage state
    const [triageModuleId, setTriageModuleId] = useState(detail.gearModuleId ?? request.gearModule?.id ?? '');
    const [triageModuleOther, setTriageModuleOther] = useState(request.gearModuleOther ?? '');
    const [triageSeverity, setTriageSeverity] = useState<TechnicalSeverity | ''>(request.technicalSeverity ?? '');
    const [assignedTeam, setAssignedTeam] = useState(detail.assignedTeam ?? '');
    const [triageNotes, setTriageNotes] = useState(detail.triageNotes ?? '');

    // Decline state
    const [declineReasonId, setDeclineReasonId] = useState('');
    const [declineComment, setDeclineComment] = useState('');

    // Assess state
    const [isReproducible, setIsReproducible] = useState<boolean>(detail.isReproducible ?? true);
    const [reproducibilityNotes, setReproducibilityNotes] = useState(detail.reproducibilityNotes ?? '');
    const [technicalImpact, setTechnicalImpact] = useState(detail.technicalImpact ?? '');
    const [technicalRisks, setTechnicalRisks] = useState(detail.technicalRisks ?? '');
    const [technicalDependencies, setTechnicalDependencies] = useState(detail.technicalDependencies ?? '');
    const [estimatedEffort, setEstimatedEffort] = useState(detail.estimatedEffort ?? '');
    const [assessSeverity, setAssessSeverity] = useState<TechnicalSeverity>(request.technicalSeverity ?? 'MEDIUM');

    // Prioritize state
    const [prioritizeDecision, setPrioritizeDecision] = useState<PrioritizationDecision>('APPROVE');
    const [priority, setPriority] = useState<RequestPriority>(request.priority ?? 'HIGH');
    const [deferralReason, setDeferralReason] = useState(detail.deferralReason ?? '');
    const [prioritizeReasonId, setPrioritizeReasonId] = useState('');
    const [prioritizeComment, setPrioritizeComment] = useState('');

    // Finalize Requirements state
    const [finalizedSpecification, setFinalizedSpecification] = useState(detail.finalizedSpecification ?? '');
    const [acceptanceCriteria, setAcceptanceCriteria] = useState(detail.acceptanceCriteria ?? '');
    const [readinessDependencies, setReadinessDependencies] = useState(detail.readinessDependencies ?? '');
    const [stakeholdersConsulted, setStakeholdersConsulted] = useState(detail.stakeholdersConsulted ?? '');
    const [dorConfirmed, setDorConfirmed] = useState(detail.definitionOfReadyConfirmed ?? false);

    // Schedule Development state
    const [planType, setPlanType] = useState<DevelopmentPlanType>(request.developmentPlanType ?? 'SPRINT');
    const [sprintName, setSprintName] = useState(request.sprintName ?? '');
    const [assignedDeveloperId, setAssignedDeveloperId] = useState(
        detail.assignedDeveloperId ?? request.assignedDeveloper?.id ?? ''
    );
    const [targetStartDate, setTargetStartDate] = useState(
        detail.targetStartDate ? detail.targetStartDate.slice(0, 10) : ''
    );
    const [targetCompletionDate, setTargetCompletionDate] = useState(
        detail.targetCompletionDate ? detail.targetCompletionDate.slice(0, 10) : ''
    );
    const [developmentNotes, setDevelopmentNotes] = useState(detail.developmentNotes ?? '');

    // Complete Development state
    const [implCompleted, setImplCompleted] = useState(true);
    const [reviewCompleted, setReviewCompleted] = useState(true);
    const [pullRequestUrl, setPullRequestUrl] = useState(detail.pullRequestUrl ?? '');
    const [implementationNotes, setImplementationNotes] = useState(detail.implementationNotes ?? '');
    const [codeReviewNotes, setCodeReviewNotes] = useState(detail.codeReviewNotes ?? '');

    // QA / UAT / Release / Close state
    const [qaAcceptanceVerified, setQaAcceptanceVerified] = useState(true);
    const [qaRegressionDone, setQaRegressionDone] = useState(true);
    const [qaNotes, setQaNotes] = useState('');
    const [qaFailureDetails, setQaFailureDetails] = useState('');
    const [uatFeedback, setUatFeedback] = useState('');
    const [releaseApproveNotes, setReleaseApproveNotes] = useState('');
    const [releaseVersion, setReleaseVersion] = useState('');
    const [deploymentDate, setDeploymentDate] = useState('');
    const [releaseNotes, setReleaseNotes] = useState('');
    const [prodVerified, setProdVerified] = useState(true);
    const [prodNotes, setProdNotes] = useState('');

    const selectedTriageModule = gearModules.find((m) => m.id === triageModuleId);

    return (
        <>
            {/* TRIAGE */}
            <Dialog open={activeModal === 'triage'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.triage.mutate(
                                {
                                    ...(triageModuleId ? { gearModuleId: triageModuleId } : {}),
                                    ...(selectedTriageModule?.isOther && triageModuleOther.trim()
                                        ? { gearModuleOther: triageModuleOther.trim() }
                                        : {}),
                                    ...(triageSeverity ? { technicalSeverity: triageSeverity } : {}),
                                    ...(assignedTeam.trim() ? { assignedTeam: assignedTeam.trim() } : {}),
                                    ...(triageNotes.trim() ? { triageNotes: triageNotes.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Review &amp; Triage Request</DialogTitle>
                            <DialogDescription>Confirm module, technical severity, and assign a team to move to Under Assessment.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Gear Module
                                <select
                                    value={triageModuleId}
                                    onChange={(e) => setTriageModuleId(e.target.value)}
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    <option value="">Keep current</option>
                                    {gearModules.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            {selectedTriageModule?.isOther && (
                                <label className="flex flex-col gap-1 font-medium">
                                    Other Module Name
                                    <TextInput value={triageModuleOther} onChange={(e) => setTriageModuleOther(e.target.value)} required />
                                </label>
                            )}
                            <label className="flex flex-col gap-1 font-medium">
                                Technical Severity
                                <select
                                    value={triageSeverity}
                                    onChange={(e) => setTriageSeverity(e.target.value as TechnicalSeverity | '')}
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    <option value="">Select severity (optional)</option>
                                    {SEVERITY_OPTIONS.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Assigned Team
                                <TextInput
                                    value={assignedTeam}
                                    onChange={(e) => setAssignedTeam(e.target.value)}
                                    placeholder="e.g. Backend Engineering"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Triage Notes
                                <textarea
                                    rows={3}
                                    value={triageNotes}
                                    onChange={(e) => setTriageNotes(e.target.value)}
                                    placeholder="Completeness check, duplicate check, routing notes…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={actions.triage.isPending}>
                                {actions.triage.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Move to Assessment
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* DECLINE */}
            <Dialog open={activeModal === 'decline'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (!declineReasonId) return;
                            actions.decline.mutate(
                                {
                                    reasonId: declineReasonId,
                                    ...(declineComment.trim() ? { comment: declineComment.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Decline Request</DialogTitle>
                            <DialogDescription>Select a standardized decline reason to return this request to the requester.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Decline Reason *
                                <select
                                    value={declineReasonId}
                                    onChange={(e) => setDeclineReasonId(e.target.value)}
                                    required
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    <option value="">Select reason…</option>
                                    {declineReasons.map((r) => (
                                        <option key={r.id} value={r.id}>
                                            {r.label}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Comment (optional)
                                <textarea
                                    rows={3}
                                    value={declineComment}
                                    onChange={(e) => setDeclineComment(e.target.value)}
                                    placeholder="Additional context for the requester…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit" variant="destructive" disabled={actions.decline.isPending || !declineReasonId}>
                                {actions.decline.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Decline Request
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* TECHNICAL ASSESSMENT */}
            <Dialog open={activeModal === 'assess'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.assess.mutate(
                                {
                                    ...(request.type === 'DEFECT' ? { isReproducible } : {}),
                                    ...(reproducibilityNotes.trim() ? { reproducibilityNotes: reproducibilityNotes.trim() } : {}),
                                    technicalImpact: technicalImpact.trim(),
                                    ...(technicalRisks.trim() ? { technicalRisks: technicalRisks.trim() } : {}),
                                    ...(technicalDependencies.trim() ? { technicalDependencies: technicalDependencies.trim() } : {}),
                                    estimatedEffort: estimatedEffort.trim(),
                                    technicalSeverity: assessSeverity,
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Technical Assessment</DialogTitle>
                            <DialogDescription>Record technical impact, risks, dependencies, effort estimate, and confirmed severity.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            {request.type === 'DEFECT' && (
                                <>
                                    <label className="flex items-center gap-2 font-medium">
                                        <input
                                            type="checkbox"
                                            checked={isReproducible}
                                            onChange={(e) => setIsReproducible(e.target.checked)}
                                            className="size-4 rounded border-input"
                                        />
                                        Defect is reproducible
                                    </label>
                                    <label className="flex flex-col gap-1 font-medium">
                                        Reproducibility Notes
                                        <textarea
                                            rows={2}
                                            value={reproducibilityNotes}
                                            onChange={(e) => setReproducibilityNotes(e.target.value)}
                                            placeholder="Environment, data conditions, reproduction details…"
                                            className="rounded-md border border-input bg-background p-2.5 text-sm"
                                        />
                                    </label>
                                </>
                            )}
                            <label className="flex flex-col gap-1 font-medium">
                                Confirmed Technical Severity *
                                <select
                                    value={assessSeverity}
                                    onChange={(e) => setAssessSeverity(e.target.value as TechnicalSeverity)}
                                    required
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    {SEVERITY_OPTIONS.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Estimated Effort *
                                <TextInput
                                    value={estimatedEffort}
                                    onChange={(e) => setEstimatedEffort(e.target.value)}
                                    placeholder="e.g. 3 days / 5 story points"
                                    required
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Technical Impact *
                                <textarea
                                    rows={3}
                                    value={technicalImpact}
                                    onChange={(e) => setTechnicalImpact(e.target.value)}
                                    placeholder="Modules, APIs, schemas, or services affected…"
                                    required
                                    minLength={3}
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Technical Risks
                                <textarea
                                    rows={2}
                                    value={technicalRisks}
                                    onChange={(e) => setTechnicalRisks(e.target.value)}
                                    placeholder="Regression risks, data migration concerns…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Technical Dependencies
                                <textarea
                                    rows={2}
                                    value={technicalDependencies}
                                    onChange={(e) => setTechnicalDependencies(e.target.value)}
                                    placeholder="External APIs, other services, or prerequisite work…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={actions.assess.isPending}>
                                {actions.assess.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Save Assessment
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* PRIORITIZE */}
            <Dialog open={activeModal === 'prioritize'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.prioritize.mutate(
                                {
                                    decision: prioritizeDecision,
                                    ...(prioritizeDecision === 'APPROVE' ? { priority } : {}),
                                    ...(prioritizeDecision === 'DEFER' ? { deferralReason: deferralReason.trim(), priority } : {}),
                                    ...(prioritizeDecision === 'DECLINE' ? { reasonId: prioritizeReasonId } : {}),
                                    ...(prioritizeComment.trim() ? { comment: prioritizeComment.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Prioritize Request</DialogTitle>
                            <DialogDescription>Approve for planning, defer to a later cycle, or decline with a reason.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Decision *
                                <select
                                    value={prioritizeDecision}
                                    onChange={(e) => setPrioritizeDecision(e.target.value as PrioritizationDecision)}
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    <option value="APPROVE">Approve for Planning</option>
                                    <option value="DEFER">Defer</option>
                                    <option value="DECLINE">Decline</option>
                                </select>
                            </label>
                            {prioritizeDecision !== 'DECLINE' && (
                                <label className="flex flex-col gap-1 font-medium">
                                    Priority {prioritizeDecision === 'APPROVE' ? '*' : '(optional)'}
                                    <select
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value as RequestPriority)}
                                        className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                    >
                                        {PRIORITY_OPTIONS.map((p) => (
                                            <option key={p} value={p}>
                                                {p}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            )}
                            {prioritizeDecision === 'DEFER' && (
                                <label className="flex flex-col gap-1 font-medium">
                                    Deferral Reason *
                                    <textarea
                                        rows={3}
                                        value={deferralReason}
                                        onChange={(e) => setDeferralReason(e.target.value)}
                                        required
                                        placeholder="Explain why this request is deferred…"
                                        className="rounded-md border border-input bg-background p-2.5 text-sm"
                                    />
                                </label>
                            )}
                            {prioritizeDecision === 'DECLINE' && (
                                <label className="flex flex-col gap-1 font-medium">
                                    Decline Reason *
                                    <select
                                        value={prioritizeReasonId}
                                        onChange={(e) => setPrioritizeReasonId(e.target.value)}
                                        required
                                        className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                    >
                                        <option value="">Select reason…</option>
                                        {declineReasons.map((r) => (
                                            <option key={r.id} value={r.id}>
                                                {r.label}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            )}
                            <label className="flex flex-col gap-1 font-medium">
                                Comments (optional)
                                <textarea
                                    rows={2}
                                    value={prioritizeComment}
                                    onChange={(e) => setPrioritizeComment(e.target.value)}
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant={prioritizeDecision === 'DECLINE' ? 'destructive' : 'default'}
                                disabled={actions.prioritize.isPending}
                            >
                                {actions.prioritize.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Save Decision
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* FINALIZE REQUIREMENTS */}
            <Dialog open={activeModal === 'finalize-requirements'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.finalizeRequirements.mutate(
                                {
                                    finalizedSpecification: finalizedSpecification.trim(),
                                    acceptanceCriteria: acceptanceCriteria.trim(),
                                    ...(readinessDependencies.trim() ? { readinessDependencies: readinessDependencies.trim() } : {}),
                                    ...(stakeholdersConsulted.trim() ? { stakeholdersConsulted: stakeholdersConsulted.trim() } : {}),
                                    definitionOfReadyConfirmed: dorConfirmed,
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Finalize Requirements &amp; Move to Planned</DialogTitle>
                            <DialogDescription>Provide the finalized specification, acceptance criteria, and confirm Definition of Ready.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Finalized Specification *
                                <textarea
                                    rows={3}
                                    value={finalizedSpecification}
                                    onChange={(e) => setFinalizedSpecification(e.target.value)}
                                    required
                                    minLength={5}
                                    placeholder="Final user story or bug fix specification…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Acceptance Criteria *
                                <textarea
                                    rows={3}
                                    value={acceptanceCriteria}
                                    onChange={(e) => setAcceptanceCriteria(e.target.value)}
                                    required
                                    minLength={5}
                                    placeholder="- Given… when… then…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Readiness Dependencies
                                <textarea
                                    rows={2}
                                    value={readinessDependencies}
                                    onChange={(e) => setReadinessDependencies(e.target.value)}
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Stakeholders Consulted
                                <TextInput
                                    value={stakeholdersConsulted}
                                    onChange={(e) => setStakeholdersConsulted(e.target.value)}
                                    placeholder="e.g. Finance HOD, Operations Lead"
                                />
                            </label>
                            <label className="flex items-center gap-2 font-medium">
                                <input
                                    type="checkbox"
                                    checked={dorConfirmed}
                                    onChange={(e) => setDorConfirmed(e.target.checked)}
                                    required
                                    className="size-4 rounded border-input"
                                />
                                Confirm Definition of Ready *
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={actions.finalizeRequirements.isPending || !dorConfirmed}>
                                {actions.finalizeRequirements.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Mark as Planned
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* SCHEDULE DEVELOPMENT */}
            <Dialog open={activeModal === 'schedule-development'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.scheduleDevelopment.mutate(
                                {
                                    developmentPlanType: planType,
                                    ...(planType === 'SPRINT' && sprintName.trim() ? { sprintName: sprintName.trim() } : {}),
                                    ...(assignedDeveloperId ? { assignedDeveloperId } : {}),
                                    ...(targetStartDate ? { targetStartDate: new Date(targetStartDate).toISOString() } : {}),
                                    ...(targetCompletionDate
                                        ? { targetCompletionDate: new Date(targetCompletionDate).toISOString() }
                                        : {}),
                                    ...(developmentNotes.trim() ? { developmentNotes: developmentNotes.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Schedule for Development</DialogTitle>
                            <DialogDescription>Place this request into a sprint or backlog and assign a developer.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Plan Type *
                                <select
                                    value={planType}
                                    onChange={(e) => setPlanType(e.target.value as DevelopmentPlanType)}
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                >
                                    <option value="SPRINT">Sprint</option>
                                    <option value="BACKLOG">Backlog</option>
                                </select>
                            </label>
                            {planType === 'SPRINT' && (
                                <label className="flex flex-col gap-1 font-medium">
                                    Sprint Name *
                                    <TextInput
                                        value={sprintName}
                                        onChange={(e) => setSprintName(e.target.value)}
                                        placeholder="e.g. Sprint 24"
                                        required
                                    />
                                </label>
                            )}
                            {canReadUsers && (
                                <label className="flex flex-col gap-1 font-medium">
                                    Assigned Developer
                                    <select
                                        value={assignedDeveloperId}
                                        onChange={(e) => setAssignedDeveloperId(e.target.value)}
                                        className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                    >
                                        <option value="">Unassigned</option>
                                        {developers.map((dev) => (
                                            <option key={dev.id} value={dev.id}>
                                                {dev.name ? `${dev.name} (${dev.email})` : dev.email}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            )}
                            <div className="grid grid-cols-2 gap-3">
                                <label className="flex flex-col gap-1 font-medium">
                                    Target Start Date
                                    <TextInput
                                        type="date"
                                        value={targetStartDate}
                                        onChange={(e) => setTargetStartDate(e.target.value)}
                                    />
                                </label>
                                <label className="flex flex-col gap-1 font-medium">
                                    Target Completion Date
                                    <TextInput
                                        type="date"
                                        value={targetCompletionDate}
                                        onChange={(e) => setTargetCompletionDate(e.target.value)}
                                    />
                                </label>
                            </div>
                            <label className="flex flex-col gap-1 font-medium">
                                Development Notes
                                <textarea
                                    rows={2}
                                    value={developmentNotes}
                                    onChange={(e) => setDevelopmentNotes(e.target.value)}
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={actions.scheduleDevelopment.isPending}>
                                {actions.scheduleDevelopment.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Schedule Development
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* COMPLETE DEVELOPMENT & HANDOVER TO QA */}
            <Dialog open={activeModal === 'complete-development'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.completeDevelopment.mutate(
                                {
                                    implementationCompleted: implCompleted,
                                    codeReviewCompleted: reviewCompleted,
                                    ...(pullRequestUrl.trim() ? { pullRequestUrl: pullRequestUrl.trim() } : {}),
                                    ...(implementationNotes.trim() ? { implementationNotes: implementationNotes.trim() } : {}),
                                    ...(codeReviewNotes.trim() ? { codeReviewNotes: codeReviewNotes.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Complete Development &amp; Handover to QA</DialogTitle>
                            <DialogDescription>Confirm implementation and code review are complete to move this request to In QA.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex items-center gap-2 font-medium">
                                <input
                                    type="checkbox"
                                    checked={implCompleted}
                                    onChange={(e) => setImplCompleted(e.target.checked)}
                                    required
                                    className="size-4 rounded border-input"
                                />
                                Implementation completed *
                            </label>
                            <label className="flex items-center gap-2 font-medium">
                                <input
                                    type="checkbox"
                                    checked={reviewCompleted}
                                    onChange={(e) => setReviewCompleted(e.target.checked)}
                                    required
                                    className="size-4 rounded border-input"
                                />
                                Code review completed *
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Pull Request URL
                                <TextInput
                                    type="url"
                                    value={pullRequestUrl}
                                    onChange={(e) => setPullRequestUrl(e.target.value)}
                                    placeholder="https://github.com/org/repo/pull/123"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Implementation Notes for QA
                                <textarea
                                    rows={3}
                                    value={implementationNotes}
                                    onChange={(e) => setImplementationNotes(e.target.value)}
                                    placeholder="Summary of changes and how QA should verify…"
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Code Review Notes
                                <textarea
                                    rows={2}
                                    value={codeReviewNotes}
                                    onChange={(e) => setCodeReviewNotes(e.target.value)}
                                    className="rounded-md border border-input bg-background p-2.5 text-sm"
                                />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={actions.completeDevelopment.isPending || !implCompleted || !reviewCompleted}
                            >
                                {actions.completeDevelopment.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Handover to QA
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* QA PASS */}
            <Dialog open={activeModal === 'qa-pass'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.qaPass.mutate(
                                {
                                    acceptanceCriteriaVerified: qaAcceptanceVerified,
                                    regressionTestingCompleted: qaRegressionDone,
                                    ...(qaNotes.trim() ? { notes: qaNotes.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Pass QA Verification</DialogTitle>
                            <DialogDescription>Confirm acceptance criteria and regression testing to move this request to Pending UAT.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex items-center gap-2 font-medium">
                                <input type="checkbox" checked={qaAcceptanceVerified} onChange={(e) => setQaAcceptanceVerified(e.target.checked)} required className="size-4 rounded border-input" />
                                Acceptance criteria verified *
                            </label>
                            <label className="flex items-center gap-2 font-medium">
                                <input type="checkbox" checked={qaRegressionDone} onChange={(e) => setQaRegressionDone(e.target.checked)} required className="size-4 rounded border-input" />
                                Regression testing completed *
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                QA Notes (optional)
                                <textarea rows={3} value={qaNotes} onChange={(e) => setQaNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                            <Button type="submit" disabled={actions.qaPass.isPending || !qaAcceptanceVerified || !qaRegressionDone}>
                                {actions.qaPass.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Pass QA
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* QA FAIL */}
            <Dialog open={activeModal === 'qa-fail'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.qaFail.mutate(
                                {
                                    failureDetails: qaFailureDetails.trim(),
                                    ...(qaNotes.trim() ? { notes: qaNotes.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Fail QA Verification</DialogTitle>
                            <DialogDescription>Describe the failure details to return this request to In Progress for engineering rework.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Failure Details *
                                <textarea rows={3} value={qaFailureDetails} onChange={(e) => setQaFailureDetails(e.target.value)} required className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Environment / Additional Notes (optional)
                                <textarea rows={2} value={qaNotes} onChange={(e) => setQaNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                            <Button type="submit" variant="destructive" disabled={actions.qaFail.isPending || !qaFailureDetails.trim()}>
                                {actions.qaFail.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Fail QA &amp; Return
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* UAT APPROVE */}
            <Dialog open={activeModal === 'uat-approve'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.uatApprove.mutate(
                                { ...(uatFeedback.trim() ? { feedback: uatFeedback.trim() } : {}) },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Approve Business UAT</DialogTitle>
                            <DialogDescription>Sign off on UAT to move this request to Ready for Release.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                UAT Feedback (optional)
                                <textarea rows={3} value={uatFeedback} onChange={(e) => setUatFeedback(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                            <Button type="submit" disabled={actions.uatApprove.isPending}>
                                {actions.uatApprove.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Approve UAT
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* UAT REJECT */}
            <Dialog open={activeModal === 'uat-reject'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.uatReject.mutate({ feedback: uatFeedback.trim() }, { onSuccess: onClose });
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Reject Business UAT</DialogTitle>
                            <DialogDescription>Provide required feedback to return this request to In Progress.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Rejection Feedback *
                                <textarea rows={3} value={uatFeedback} onChange={(e) => setUatFeedback(e.target.value)} required className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                            <Button type="submit" variant="destructive" disabled={actions.uatReject.isPending || !uatFeedback.trim()}>
                                {actions.uatReject.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Reject UAT
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* APPROVE RELEASE */}
            <Dialog open={activeModal === 'release-approve'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.releaseApprove.mutate(
                                { ...(releaseApproveNotes.trim() ? { notes: releaseApproveNotes.trim() } : {}) },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Authorize Production Release</DialogTitle>
                            <DialogDescription>Approve this request for production deployment.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Authorization Notes (optional)
                                <textarea rows={3} value={releaseApproveNotes} onChange={(e) => setReleaseApproveNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                            <Button type="submit" disabled={actions.releaseApprove.isPending}>
                                {actions.releaseApprove.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Authorize Release
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* RECORD RELEASE */}
            <Dialog open={activeModal === 'record-release'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.recordRelease.mutate(
                                {
                                    releaseVersion: releaseVersion.trim(),
                                    ...(deploymentDate ? { deploymentDate: new Date(deploymentDate).toISOString() } : {}),
                                    ...(releaseNotes.trim() ? { releaseNotes: releaseNotes.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Record Production Release</DialogTitle>
                            <DialogDescription>Record the deployed release version and notify stakeholders.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex flex-col gap-1 font-medium">
                                Release Version *
                                <TextInput value={releaseVersion} onChange={(e) => setReleaseVersion(e.target.value)} placeholder="e.g. v2.14.0" required />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Deployment Date (optional)
                                <TextInput type="datetime-local" value={deploymentDate} onChange={(e) => setDeploymentDate(e.target.value)} />
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Release Notes (optional)
                                <textarea rows={3} value={releaseNotes} onChange={(e) => setReleaseNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                            <Button type="submit" disabled={actions.recordRelease.isPending || !releaseVersion.trim()}>
                                {actions.recordRelease.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Record Release
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* CLOSE REQUEST */}
            <Dialog open={activeModal === 'close-request'} onOpenChange={(o) => !o && onClose()}>
                <DialogContent className="sm:max-w-md">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            actions.closeRequest.mutate(
                                {
                                    productionVerified: prodVerified,
                                    ...(prodNotes.trim() ? { productionVerificationNotes: prodNotes.trim() } : {}),
                                },
                                { onSuccess: onClose }
                            );
                        }}
                        className="flex flex-col gap-4"
                    >
                        <DialogHeader>
                            <DialogTitle>Verify in Production &amp; Close</DialogTitle>
                            <DialogDescription>Confirm production verification to close this request.</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-3 text-sm">
                            <label className="flex items-center gap-2 font-medium">
                                <input type="checkbox" checked={prodVerified} onChange={(e) => setProdVerified(e.target.checked)} required className="size-4 rounded border-input" />
                                Production verification completed *
                            </label>
                            <label className="flex flex-col gap-1 font-medium">
                                Verification Notes (optional)
                                <textarea rows={3} value={prodNotes} onChange={(e) => setProdNotes(e.target.value)} className="rounded-md border border-input bg-background p-2.5 text-sm" />
                            </label>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                            <Button type="submit" disabled={actions.closeRequest.isPending || !prodVerified}>
                                {actions.closeRequest.isPending && <Loader2Icon className="size-4 animate-spin" />}
                                Close Request
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
