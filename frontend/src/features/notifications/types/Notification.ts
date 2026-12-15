export type NotificationItem = {
    id: string;
    userId: string;
    requestId: string | null;
    title: string;
    message: string;
    type: string;
    isRead: boolean;
    readAt: string | null;
    createdAt: string;
};

export type PaginationMeta = {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
};

export type NotificationsResponse = {
    items: NotificationItem[];
    unreadCount: number;
    meta: PaginationMeta;
};
