'use client';

import { useMemo, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { Resolver } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { appConfig } from '@/config/appConfig';
import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';
import { useGearModules } from '@/features/master-data/hooks/useMasterData';

import { requestFormDefaultValues } from '../constants/requestFormDefaultValues';
import { buildRequestFormSchema } from '../functions/buildRequestFormSchema';
import { buildCreateRequestBody } from '../functions/buildRequestRequestBody';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestFormValues } from '../types/RequestFormValues';
import type { RequestMutationResponse, RequestUpserted } from '../types/RequestUpserted';

export default function useCreateRequest() {
    const router = useRouter();
    const { axiosInstance } = useAxios();
    const { gearModules } = useGearModules(false);

    const [submittedRequest, setSubmittedRequest] = useState<RequestUpserted | null>(null);
    const [pendingMode, setPendingMode] = useState<'submit' | 'draft' | null>(null);

    const schema = useMemo(() => buildRequestFormSchema({ gearModules }), [gearModules]);

    const form = useForm<RequestFormValues>({
        resolver: zodResolver(schema) as Resolver<RequestFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: requestFormDefaultValues,
    });

    const mutation = useMutation({
        mutationFn: async ({ values, shouldSubmit }: { values: RequestFormValues; shouldSubmit: boolean }) => {
            const createBody = buildCreateRequestBody(values, false);
            const createRes = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.base(), createBody);
            const created = createRes.data.request;

            const files = values.requestType === 'DEFECT' ? values.evidence : values.supportingMaterial;
            for (const file of files) {
                const formData = new FormData();
                formData.append('file', file);
                await axiosInstance.post(requestsRoutes.api.attachments(created.id), formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }

            if (shouldSubmit) {
                const submitRes = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.submit(created.id));
                return submitRes.data.request;
            }

            return created;
        },
        onSuccess: (request, { shouldSubmit }) => {
            void queryClient.invalidateQueries({ queryKey: ['requests'] });
            setPendingMode(null);
            if (shouldSubmit) {
                setSubmittedRequest(request);
                toast.success('Request submitted successfully.');
            } else {
                toast.success('Draft saved.');
                router.push(requestsRoutes.pages.details(request.id));
            }
        },
        onError: (err) => {
            setPendingMode(null);
            toast.error(getApiErrorMessage(err, 'Failed to save request. Please try again.'));
        },
    });

    function submit(): void {
        if (mutation.isPending) return;
        const values = form.getValues();
        setPendingMode('submit');
        mutation.mutate({ values, shouldSubmit: true });
    }

    function saveDraft(): void {
        if (mutation.isPending) return;
        const values = form.getValues();
        if (!values.requestType) {
            toast.error('Please choose a request type before saving a draft.');
            return;
        }
        setPendingMode('draft');
        mutation.mutate({ values, shouldSubmit: false });
    }

    function cancel(): void {
        router.push(requestsRoutes.pages.list());
    }

    function startNewRequest(): void {
        form.reset(requestFormDefaultValues);
        setSubmittedRequest(null);
    }

    return {
        form,
        submit,
        saveDraft,
        cancel,
        startNewRequest,
        submittedRequest,
        isPending: mutation.isPending,
        isSubmitting: mutation.isPending && pendingMode === 'submit',
        isSavingDraft: mutation.isPending && pendingMode === 'draft',
    };
}
