'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage, readableApiMessage } from '@/core/http/utils/getApiErrorMessage';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestMutationResponse } from '../types/RequestUpserted';
import type {
    AssessPayload,
    CloseRequestPayload,
    CompleteDevelopmentPayload,
    DeclinePayload,
    FinalizeRequirementsPayload,
    PrioritizePayload,
    QaFailPayload,
    QaPassPayload,
    RecordReleasePayload,
    ReleaseApprovePayload,
    ScheduleDevelopmentPayload,
    TriagePayload,
    UatApprovePayload,
    UatRejectPayload,
} from '../types/WorkflowPayloads';
import { useRequestAttachments } from './useRequestAttachments';

export type {
    AssessPayload,
    CloseRequestPayload,
    CompleteDevelopmentPayload,
    DeclinePayload,
    FinalizeRequirementsPayload,
    PrioritizePayload,
    QaFailPayload,
    QaPassPayload,
    RecordReleasePayload,
    ReleaseApprovePayload,
    ScheduleDevelopmentPayload,
    TriagePayload,
    UatApprovePayload,
    UatRejectPayload,
};

function invalidateAllRequestQueries(): void {
    void queryClient.invalidateQueries({ queryKey: ['requests'] });
}

function useWorkflowMutation<TPayload = void, TResponse extends { message?: string } = RequestMutationResponse>(
    mutationFn: (payload: TPayload) => Promise<TResponse>,
    successFallback: string,
    errorFallback: string
) {
    return useMutation({
        mutationFn,
        onSuccess: (data) => {
            invalidateAllRequestQueries();
            toast.success(readableApiMessage(data.message, successFallback));
        },
        onError: (err) => toast.error(getApiErrorMessage(err, errorFallback)),
    });
}

export function useRequestWorkflowActions(requestId: string) {
    const { axiosInstance } = useAxios();
    const { deleteAttachment, downloadAttachment } = useRequestAttachments(requestId);

    const postAction = <TPayload>(url: string) => {
        return async (payload: TPayload): Promise<RequestMutationResponse> => {
            const res = await axiosInstance.post<RequestMutationResponse>(url, payload);
            return res.data;
        };
    };

    const postEmptyAction = (url: string) => {
        return async (): Promise<RequestMutationResponse> => {
            const res = await axiosInstance.post<RequestMutationResponse>(url);
            return res.data;
        };
    };

    const submitDraft = useWorkflowMutation(
        postEmptyAction(requestsRoutes.api.submit(requestId)),
        'Request submitted.',
        'Failed to submit draft.'
    );

    const deleteDraft = useWorkflowMutation<void, { message: string }>(
        async () => {
            const res = await axiosInstance.delete<{ message: string }>(requestsRoutes.api.details(requestId));
            return res.data;
        },
        'Draft deleted.',
        'Failed to delete draft.'
    );

    const triage = useWorkflowMutation(
        postAction<TriagePayload>(requestsRoutes.api.triage(requestId)),
        'Request triaged and moved to Under Assessment.',
        'Failed to triage request.'
    );

    const decline = useWorkflowMutation(
        postAction<DeclinePayload>(requestsRoutes.api.decline(requestId)),
        'Request declined.',
        'Failed to decline request.'
    );

    const assess = useWorkflowMutation(
        postAction<AssessPayload>(requestsRoutes.api.assess(requestId)),
        'Technical assessment saved.',
        'Failed to save assessment.'
    );

    const prioritize = useWorkflowMutation(
        postAction<PrioritizePayload>(requestsRoutes.api.prioritize(requestId)),
        'Prioritization decision saved.',
        'Failed to prioritize request.'
    );

    const finalizeRequirements = useWorkflowMutation(
        postAction<FinalizeRequirementsPayload>(requestsRoutes.api.finalizeRequirements(requestId)),
        'Requirements finalized. Request moved to Planned.',
        'Failed to finalize requirements.'
    );

    const scheduleDevelopment = useWorkflowMutation(
        postAction<ScheduleDevelopmentPayload>(requestsRoutes.api.scheduleDevelopment(requestId)),
        'Development scheduled.',
        'Failed to schedule development.'
    );

    const startDevelopment = useWorkflowMutation(
        postEmptyAction(requestsRoutes.api.startDevelopment(requestId)),
        'Development started. Status is now In Progress.',
        'Failed to start development.'
    );

    const completeDevelopment = useWorkflowMutation(
        postAction<CompleteDevelopmentPayload>(requestsRoutes.api.completeDevelopment(requestId)),
        'Development completed and handed over to QA.',
        'Failed to complete development.'
    );

    const qaPass = useWorkflowMutation(
        postAction<QaPassPayload>(requestsRoutes.api.qaPass(requestId)),
        'QA passed. Request moved to Pending UAT.',
        'Failed to pass QA verification.'
    );

    const qaFail = useWorkflowMutation(
        postAction<QaFailPayload>(requestsRoutes.api.qaFail(requestId)),
        'QA failed. Request returned to In Progress.',
        'Failed to record QA failure.'
    );

    const uatApprove = useWorkflowMutation(
        postAction<UatApprovePayload>(requestsRoutes.api.uatApprove(requestId)),
        'UAT approved. Request is Ready for Release.',
        'Failed to approve UAT.'
    );

    const uatReject = useWorkflowMutation(
        postAction<UatRejectPayload>(requestsRoutes.api.uatReject(requestId)),
        'UAT rejected. Request returned to In Progress.',
        'Failed to reject UAT.'
    );

    const releaseApprove = useWorkflowMutation(
        postAction<ReleaseApprovePayload>(requestsRoutes.api.releaseApprove(requestId)),
        'Production release authorized.',
        'Failed to approve release.'
    );

    const recordRelease = useWorkflowMutation(
        postAction<RecordReleasePayload>(requestsRoutes.api.recordRelease(requestId)),
        'Production release recorded.',
        'Failed to record release.'
    );

    const closeRequest = useWorkflowMutation(
        postAction<CloseRequestPayload>(requestsRoutes.api.closeRequest(requestId)),
        'Request verified and closed.',
        'Failed to close request.'
    );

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
