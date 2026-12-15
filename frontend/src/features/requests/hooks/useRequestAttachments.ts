'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage, readableApiMessage } from '@/core/http/utils/getApiErrorMessage';

import { requestsRoutes } from '../routes/requestsRoutes';
import { downloadRequestAttachment } from '../services/requestAttachments';

export function useRequestAttachments(requestId: string) {
    const { axiosInstance } = useAxios();

    const deleteAttachment = useMutation({
        mutationFn: async (attachmentId: string) => {
            const res = await axiosInstance.delete<{ message: string }>(
                requestsRoutes.api.attachment(requestId, attachmentId)
            );
            return res.data;
        },
        onSuccess: (data) => {
            void queryClient.invalidateQueries({ queryKey: ['requests'] });
            toast.success(readableApiMessage(data.message, 'Attachment removed.'));
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to remove attachment.')),
    });

    async function downloadAttachment(downloadUrl: string, fileName: string): Promise<void> {
        try {
            await downloadRequestAttachment(axiosInstance, downloadUrl, fileName);
        } catch (err) {
            toast.error(getApiErrorMessage(err, 'Failed to download attachment.'));
        }
    }

    return {
        deleteAttachment,
        downloadAttachment,
    };
}
