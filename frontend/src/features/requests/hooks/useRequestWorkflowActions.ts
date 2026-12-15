'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';

import { requestsRoutes } from '../routes/requestsRoutes';
import type {
    DevelopmentPlanType,
    PrioritizationDecision,
    RequestPriority,
    TechnicalSeverity,
} from '../types/Request';
import type { RequestMutationResponse } from '../types/RequestUpserted';

export type TriagePayload = {
    gearModuleId?: string;
    gearModuleOther?: string;
    technicalSeverity?: TechnicalSeverity;
    assignedTeam?: string;
    triageNotes?: string;
};

export type DeclinePayload = {
    reasonId: string;
    comment?: string;
};

export type AssessPayload = {
    isReproducible?: boolean;
    reproducibilityNotes?: string;
    technicalImpact: string;
    technicalRisks?: string;
    technicalDependencies?: string;
    estimatedEffort: string;
    technicalSeverity: TechnicalSeverity;
};

export type PrioritizePayload = {
    decision: PrioritizationDecision;
    priority?: RequestPriority;
    deferralReason?: string;
    reasonId?: string;
    comment?: string;
};

export type FinalizeRequirementsPayload = {
    finalizedSpecification: string;
    acceptanceCriteria: string;
    readinessDependencies?: string;
    definitionOfReadyConfirmed: boolean;
    stakeholdersConsulted?: string;
};

export type ScheduleDevelopmentPayload = {
    developmentPlanType: DevelopmentPlanType;
    sprintName?: string;
    assignedDeveloperId?: string;
    targetStartDate?: string;
    targetCompletionDate?: string;
    developmentNotes?: string;
};

export type CompleteDevelopmentPayload = {
    implementationCompleted: boolean;
    codeReviewCompleted: boolean;
    implementationNotes?: string;
    pullRequestUrl?: string;
    codeReviewNotes?: string;
};

function invalidateAllRequestQueries(): void {
    void queryClient.invalidateQueries({ queryKey: ['requests'] });
}

export function useRequestWorkflowActions(requestId: string) {
    const { axiosInstance } = useAxios();

    const submitDraft = useMutation({
        mutationFn: async () => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.submit(requestId));
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Request submitted.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to submit draft.')),
    });

    const deleteDraft = useMutation({
        mutationFn: async () => {
            const res = await axiosInstance.delete<{ message: string }>(requestsRoutes.api.details(requestId));
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Draft deleted.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to delete draft.')),
    });

    const triage = useMutation({
        mutationFn: async (payload: TriagePayload) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.triage(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Request triaged and moved to Under Assessment.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to triage request.')),
    });

    const decline = useMutation({
        mutationFn: async (payload: DeclinePayload) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.decline(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Request declined.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to decline request.')),
    });

    const assess = useMutation({
        mutationFn: async (payload: AssessPayload) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.assess(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Technical assessment saved.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to save assessment.')),
    });

    const prioritize = useMutation({
        mutationFn: async (payload: PrioritizePayload) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.prioritize(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Prioritization decision saved.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to prioritize request.')),
    });

    const finalizeRequirements = useMutation({
        mutationFn: async (payload: FinalizeRequirementsPayload) => {
            const res = await axiosInstance.post<RequestMutationResponse>(
                requestsRoutes.api.finalizeRequirements(requestId),
                payload
            );
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Requirements finalized. Request moved to Planned.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to finalize requirements.')),
    });

    const scheduleDevelopment = useMutation({
        mutationFn: async (payload: ScheduleDevelopmentPayload) => {
            const res = await axiosInstance.post<RequestMutationResponse>(
                requestsRoutes.api.scheduleDevelopment(requestId),
                payload
            );
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Development scheduled.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to schedule development.')),
    });

    const startDevelopment = useMutation({
        mutationFn: async () => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.startDevelopment(requestId));
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Development started. Status is now In Progress.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to start development.')),
    });

    const completeDevelopment = useMutation({
        mutationFn: async (payload: CompleteDevelopmentPayload) => {
            const res = await axiosInstance.post<RequestMutationResponse>(
                requestsRoutes.api.completeDevelopment(requestId),
                payload
            );
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Development completed and handed over to QA.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to complete development.')),
    });

    const qaPass = useMutation({
        mutationFn: async (payload: { acceptanceCriteriaVerified: boolean; regressionTestingCompleted: boolean; notes?: string }) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.qaPass(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'QA passed. Request moved to Pending UAT.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to pass QA verification.')),
    });

    const qaFail = useMutation({
        mutationFn: async (payload: { failureDetails: string; notes?: string }) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.qaFail(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'QA failed. Request returned to In Progress.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to record QA failure.')),
    });

    const uatApprove = useMutation({
        mutationFn: async (payload: { feedback?: string }) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.uatApprove(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'UAT approved. Request is Ready for Release.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to approve UAT.')),
    });

    const uatReject = useMutation({
        mutationFn: async (payload: { feedback: string }) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.uatReject(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'UAT rejected. Request returned to In Progress.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to reject UAT.')),
    });

    const releaseApprove = useMutation({
        mutationFn: async (payload: { notes?: string }) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.releaseApprove(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Production release authorized.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to approve release.')),
    });

    const recordRelease = useMutation({
        mutationFn: async (payload: { releaseVersion: string; deploymentDate?: string; releaseNotes?: string }) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.recordRelease(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Production release recorded.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to record release.')),
    });

    const closeRequest = useMutation({
        mutationFn: async (payload: { productionVerified: boolean; productionVerificationNotes?: string }) => {
            const res = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.closeRequest(requestId), payload);
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Request verified and closed.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to close request.')),
    });

    const deleteAttachment = useMutation({
        mutationFn: async (attachmentId: string) => {
            const res = await axiosInstance.delete<{ message: string }>(
                requestsRoutes.api.attachment(requestId, attachmentId)
            );
            return res.data;
        },
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(data.message || 'Attachment removed.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to remove attachment.')),
    });

    async function downloadAttachment(downloadUrl: string, fileName: string): Promise<void> {
        try {
            const res = await axiosInstance.get<Blob>(downloadUrl, { responseType: 'blob' });
            const blobUrl = window.URL.createObjectURL(res.data);
            const anchor = document.createElement('a');
            anchor.href = blobUrl;
            anchor.download = fileName;
            anchor.target = '_blank';
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            setTimeout(() => window.URL.revokeObjectURL(blobUrl), 10_000);
        } catch (err) {
            toast.error(getApiErrorMessage(err, 'Failed to download attachment.'));
        }
    }

    return {
        submitDraft,
        deleteDraft,
        triage,
        decline,
        assess,
        prioritize,
        finalizeRequirements,
        scheduleDevelopment,
        startDevelopment,
        completeDevelopment,
        qaPass,
        qaFail,
        uatApprove,
        uatReject,
        releaseApprove,
        recordRelease,
        closeRequest,
        deleteAttachment,
        downloadAttachment,
    };
}
