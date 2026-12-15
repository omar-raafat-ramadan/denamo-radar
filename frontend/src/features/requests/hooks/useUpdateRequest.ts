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

import { buildRequestFormSchema } from '../functions/buildRequestFormSchema';
import { buildUpdateRequestBody } from '../functions/buildRequestRequestBody';
import { toRequestFormValues } from '../functions/toRequestFormValues';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestDetails } from '../types/RequestDetails';
import type { RequestFormValues } from '../types/RequestFormValues';
import type { RequestMutationResponse } from '../types/RequestUpserted';

export default function useUpdateRequest({ request }: { request: RequestDetails }) {
    const router = useRouter();
    const { axiosInstance } = useAxios();
    const { gearModules } = useGearModules(false);

    const isDraft = request.status === 'DRAFT';
    const [pendingMode, setPendingMode] = useState<'submit' | 'draft' | null>(null);

    const schema = useMemo(
        () =>
            buildRequestFormSchema({
                existingAttachmentCount: request.attachments.length,
                gearModules,
            }),
        [request.attachments.length, gearModules]
    );

    const form = useForm<RequestFormValues>({
        resolver: zodResolver(schema) as Resolver<RequestFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: toRequestFormValues(request),
    });

    const mutation = useMutation({
        mutationFn: async ({ values, shouldSubmit }: { values: RequestFormValues; shouldSubmit: boolean }) => {
            const updateBody = buildUpdateRequestBody(values);
            const updateRes = await axiosInstance.patch<RequestMutationResponse>(
                requestsRoutes.api.details(request.id),
                updateBody
            );
            let latest = updateRes.data.request;

            const files = values.requestType === 'DEFECT' ? values.evidence : values.supportingMaterial;
            for (const file of files) {
                const formData = new FormData();
                formData.append('file', file);
                await axiosInstance.post(requestsRoutes.api.attachments(request.id), formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }

            if (isDraft && shouldSubmit) {
                const submitRes = await axiosInstance.post<RequestMutationResponse>(requestsRoutes.api.submit(request.id));
                latest = submitRes.data.request;
            }

            return latest;
        },
        onSuccess: (updated, { shouldSubmit }) => {
            void queryClient.invalidateQueries({ queryKey: ['requests'] });
            setPendingMode(null);
            toast.success(
                isDraft && shouldSubmit
                    ? 'Request submitted successfully.'
                    : isDraft
                      ? 'Draft updated.'
                      : 'Request updated.'
            );
            router.push(requestsRoutes.pages.details(updated.id));
        },
        onError: (err) => {
            setPendingMode(null);
            toast.error(getApiErrorMessage(err, 'Failed to update request.'));
        },
    });

    function submit(): void {
        if (mutation.isPending) return;
        setPendingMode('submit');
        mutation.mutate({ values: form.getValues(), shouldSubmit: true });
    }

    function saveDraft(): void {
        if (mutation.isPending) return;
        setPendingMode('draft');
        mutation.mutate({ values: form.getValues(), shouldSubmit: false });
    }

    function cancel(): void {
        router.push(requestsRoutes.pages.details(request.id));
    }

    return {
        form,
        isDraft,
        submit,
        saveDraft,
        cancel,
        isPending: mutation.isPending,
        isSubmitting: mutation.isPending && pendingMode === 'submit',
        isSavingDraft: mutation.isPending && pendingMode === 'draft',
    };
}
