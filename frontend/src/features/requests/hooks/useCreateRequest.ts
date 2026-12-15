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
import { usePost } from '@/core/http/hooks/usePost';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import type { MutationVars } from '@/core/http/types/MutationVars';
import type { ValidationError } from '@/core/http/types/ValidationError';
import useNavigation from '@/core/navigation/hooks/useNavigation';
import { syncWorkflowRequests } from '../functions/syncWorkflowRequests';

import { currentUser } from '../constants/mockRequests';
import { requestFormDefaultValues } from '../constants/requestFormDefaultValues';
import { buildRequestFormSchema } from '../functions/buildRequestFormSchema';
import { buildRequestRequestBody } from '../functions/buildRequestRequestBody';
import { createMockRequest } from '../functions/createMockRequest';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { CreateRequestRequestBody } from '../types/CreateRequestRequestBody';
import type { RequestFormValues } from '../types/RequestFormValues';
import type { RequestUpserted } from '../types/RequestUpserted';

export type CreateRequestFormValues = RequestFormValues;

type UseCreateRequestReturn = {
    form: UseFormReturn<CreateRequestFormValues>;
    isValid: boolean;
    isPending: boolean;
    isSubmitting: boolean;
    isSavingDraft: boolean;
    isError: boolean;
    isSuccess: boolean;
    reset: () => void;
    validationErrors: ValidationError[];
    errors: FieldErrors<CreateRequestFormValues>;
    submittedRequest: RequestUpserted | null;
    submit: () => void;
    saveDraft: () => void;
    cancel: () => void;
    startNewRequest: () => void;
    error?: ErrorResponse | null;
};

const isUsingDummyData = true;

// ----------------------------------------------------------------------------------------------------
// MARK: Hook Implementation
// ----------------------------------------------------------------------------------------------------
export default function useCreateRequest(): UseCreateRequestReturn {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { push } = useNavigation();
    const [isDraftSubmission, setIsDraftSubmission] = useState(false);
    const [submittedRequest, setSubmittedRequest] = useState<RequestUpserted | null>(null);

    const apiMutation = usePost<RequestUpserted, CreateRequestRequestBody, ErrorResponse>(requestsRoutes.api.base(), {
        showErrorToast: false,
    });
    const dummyMutation = useMutation<RequestUpserted, AxiosError<ErrorResponse>, MutationVars<CreateRequestRequestBody>>({
        mutationFn: createMockRequest,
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

    const createRequestSchema = buildRequestFormSchema();

    const form = useForm<CreateRequestFormValues>({
        resolver: zodResolver(createRequestSchema) as Resolver<CreateRequestFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: requestFormDefaultValues,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function buildRequestBody(isDraft: boolean): CreateRequestRequestBody {
        return { ...buildRequestRequestBody(form.getValues(), isDraft), requesterId: currentUser.id };
    }

    function refreshRequests(): void {
        if (isUsingDummyData) {
            queryClient.removeQueries({ queryKey: [requestsRoutes.api.base()] });
            syncWorkflowRequests();
        }
        else void queryClient.invalidateQueries({ queryKey: [requestsRoutes.api.base()] });
    }

    function submit(): void {
        if (isPending) return;
        setIsDraftSubmission(false);

        submitHandler(
            { payload: buildRequestBody(false) },
            {
                onSuccess: (createdRequest) => {
                    refreshRequests();
                    form.reset(form.getValues());
                    setSubmittedRequest(createdRequest);
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? 'Failed to submit the request. Please try again.');
                },
            }
        );
    }

    function saveDraft(): void {
        if (isPending) return;
        setIsDraftSubmission(true);

        submitHandler(
            { payload: buildRequestBody(true) },
            {
                onSuccess: (draft) => {
                    refreshRequests();
                    form.reset(requestFormDefaultValues);
                    toast.success('Draft saved', { description: 'It won’t be sent for approval until you submit it.' });
                    push(requestsRoutes.pages.edit(draft.id));
                },
                onError: (requestError) => {
                    toast.error(requestError.response?.data?.message ?? 'Failed to save the draft. Please try again.');
                },
            }
        );
    }

    function cancel(): void {
        push(requestsRoutes.pages.list());
    }

    function startNewRequest(): void {
        form.reset(requestFormDefaultValues);
        reset();
        setSubmittedRequest(null);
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
        isValid: form.formState.isValid,
        isPending,
        isSubmitting: isPending && !isDraftSubmission,
        isSavingDraft: isPending && isDraftSubmission,
        isError,
        isSuccess,
        reset,
        validationErrors,
        errors: form.formState.errors,
        submittedRequest,
        submit,
        saveDraft,
        cancel,
        startNewRequest,
        error,
    };
}
