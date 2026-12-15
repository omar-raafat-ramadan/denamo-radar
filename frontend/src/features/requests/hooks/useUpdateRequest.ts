import { useEffect, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import type { FieldErrors, Resolver, UseFormReturn } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import { getFieldErrorsFromValidationErrors } from '@/core/helpers';
import { queryClient } from '@/core/http/config';
import { usePut } from '@/core/http/hooks/usePut';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';
import type { ValidationError } from '@/core/http/types/ValidationError';
import useNavigation from '@/core/navigation/hooks/useNavigation';
import { syncWorkflowRequests } from '../functions/syncWorkflowRequests';

import { buildRequestFormSchema } from '../functions/buildRequestFormSchema';
import { buildRequestRequestBody } from '../functions/buildRequestRequestBody';
import { getMockRequestDetails } from '../functions/mockRequestStore';
import { toRequestFormValues } from '../functions/toRequestFormValues';
import { updateMockRequest } from '../functions/updateMockRequest';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { UpdateRequestRequestBody } from '../types/CreateRequestRequestBody';
import type { RequestDetails } from '../types/RequestDetails';
import type { RequestFormValues } from '../types/RequestFormValues';
import type { RequestUpserted } from '../types/RequestUpserted';

import { getRequestDetailsQueryKey } from './useFetchRequestDetails';

export type UpdateRequestFormValues = RequestFormValues;

type UseUpdateRequestParams = {
    request: RequestDetails;
};

type UseUpdateRequestReturn = {
    form: UseFormReturn<UpdateRequestFormValues>;
    isDraft: boolean;
    isValid: boolean;
    isPending: boolean;
    isSubmitting: boolean;
    isSavingDraft: boolean;
    isError: boolean;
    isSuccess: boolean;
    reset: () => void;
    validationErrors: ValidationError[];
    errors: FieldErrors<UpdateRequestFormValues>;
    submit: () => void;
    saveDraft: () => void;
    cancel: () => void;
    error?: ErrorResponse | null;
};

const isUsingDummyData = true;

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
export default function useUpdateRequest({ request }: UseUpdateRequestParams): UseUpdateRequestReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { push } = useNavigation();
    const [isDraftSubmission, setIsDraftSubmission] = useState(false);
    const isDraft = request.status === 'draft';

    const apiMutation = usePut<RequestUpserted, UpdateRequestRequestBody, ErrorResponse>(requestsRoutes.api.details(request.id), {
        showErrorToast: false,
    });
    const dummyMutation = useMutation<RequestUpserted, AxiosError<ErrorResponse>, MutationVars<UpdateRequestRequestBody>>({
        mutationFn: (variables) => updateMockRequest(request.id, variables),
    });
    const {
        submit: submitHandler,
        isPending,
        isError,
        error,
        isSuccess,
        reset,
        validationErrors,
    } = isUsingDummyData
        ? {
              ...apiMutation,
              submit: dummyMutation.mutate,
              isPending: dummyMutation.isPending,
              isError: dummyMutation.isError,
              isSuccess: dummyMutation.isSuccess,
              reset: dummyMutation.reset,
          }
        : apiMutation;

    const updateRequestSchema = buildRequestFormSchema({
        existingEvidenceCount: request.attachments.filter((attachment) => attachment.category === 'evidence').length,
        existingSupportingCount: request.attachments.filter((attachment) => attachment.category === 'supporting').length,
    });

    const form = useForm<UpdateRequestFormValues>({
        resolver: zodResolver(updateRequestSchema) as Resolver<UpdateRequestFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: toRequestFormValues(request),
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function refreshRequest(): void {
        if (isUsingDummyData) {
            queryClient.setQueryData(getRequestDetailsQueryKey(request.id), { data: getMockRequestDetails(request.id) });
            queryClient.removeQueries({ queryKey: [requestsRoutes.api.base()] });
            syncWorkflowRequests();
            return;
        }
        void queryClient.invalidateQueries({ queryKey: getRequestDetailsQueryKey(request.id) });
        void queryClient.invalidateQueries({ queryKey: [requestsRoutes.api.base()] });
    }

    function submit(): void {
        if (isPending) return;
        setIsDraftSubmission(false);

        submitHandler(
            { payload: buildRequestRequestBody(form.getValues(), false) },
            {
                onSuccess: ({ trackingId }) => {
                    refreshRequest();
                    form.reset(form.getValues());
                    push(requestsRoutes.pages.details(request.id));
                    if (isDraft) toast.success(`Request ${trackingId} submitted`, { description: 'You can follow its progress from the request page.' });
                    else toast.success('Changes saved', { description: `${trackingId} has been updated.` });
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? 'Failed to save your changes. Please try again.');
                },
            }
        );
    }

    function saveDraft(): void {
        if (isPending) return;
        setIsDraftSubmission(true);

        submitHandler(
            { payload: buildRequestRequestBody(form.getValues(), true) },
            {
                onSuccess: () => {
                    refreshRequest();
                    form.reset({ ...form.getValues(), evidence: [], supportingMaterial: [] });
                    toast.success('Draft saved', { description: 'It won’t be sent for approval until you submit it.' });
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? 'Failed to save the draft. Please try again.');
                },
            }
        );
    }

    function cancel(): void {
        push(requestsRoutes.pages.details(request.id));
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Side Effects
    // ----------------------------------------------------------------------------------------------------
    useEffect(() => {
        getFieldErrorsFromValidationErrors(validationErrors, form);
    }, [validationErrors, form]);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Return
    // ----------------------------------------------------------------------------------------------------
    return {
        form,
        isDraft,
        isValid: form.formState.isValid,
        isPending,
        isSubmitting: isPending && !isDraftSubmission,
        isSavingDraft: isPending && isDraftSubmission,
        isError,
        isSuccess,
        reset,
        validationErrors,
        errors: form.formState.errors,
        submit,
        saveDraft,
        cancel,
        error,
    };
}
