'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import useGet from '@/core/http/hooks/useGet';
import type { ErrorResponse } from '@/core/http/types/ErrorResponse';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';

import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestPerson } from '../types/Request';

export type RequestComment = {
    id: string;
    requestId: string;
    body: string;
    author: RequestPerson;
    createdAt: string;
    updatedAt: string;
};

export function useRequestComments(requestId: string) {
    const { axiosInstance } = useAxios();
    const key = ['requests', 'comments', requestId];

    const query = useGet<RequestComment[], ErrorResponse>(requestsRoutes.api.comments(requestId), {
        keys: key,
        enabled: Boolean(requestId),
        showErrorToast: false,
    });

    const addComment = useMutation({
        mutationFn: async (body: string) => {
            const res = await axiosInstance.post<RequestComment>(requestsRoutes.api.comments(requestId), { body });
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: key });
            toast.success('Comment posted.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to post comment.')),
    });

    const deleteComment = useMutation({
        mutationFn: async (commentId: string) => {
            await axiosInstance.delete(requestsRoutes.api.comment(requestId, commentId));
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: key });
            toast.success('Comment deleted.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to delete comment.')),
    });

    return {
        ...query,
        comments: query.response ?? [],
        addComment,
        deleteComment,
    };
}
