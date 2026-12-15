'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';

import type { NotificationItem, NotificationsResponse } from '../types/Notification';

const NOTIFICATIONS_KEY = ['notifications'] as const;

export function useNotifications(enabled = true) {
    const { axiosInstance } = useAxios();

    const query = useQuery<NotificationsResponse>({
        queryKey: NOTIFICATIONS_KEY,
        queryFn: async () => {
            const res = await axiosInstance.get<NotificationsResponse>('/notifications');
            return res.data;
        },
        enabled,
        refetchInterval: 30_000,
    });

    const markAsRead = useMutation({
        mutationFn: async (id: string) => {
            const res = await axiosInstance.patch<NotificationItem>(`/notifications/${id}/read`);
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY });
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to mark notification as read.')),
    });

    const markAllAsRead = useMutation({
        mutationFn: async () => {
            const res = await axiosInstance.patch<{ updatedCount: number }>('/notifications/read-all');
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY });
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to mark all notifications as read.')),
    });

    return {
        ...query,
        notifications: query.data?.items ?? [],
        unreadCount: query.data?.unreadCount ?? 0,
        markAsRead,
        markAllAsRead,
    };
}
