'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Bell, CheckCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/Button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/Popover';
import { cn } from '@/components/utils';
import { requestsRoutes } from '@/features/requests/routes/requestsRoutes';
import { useLocale } from '@/i18n/LocaleProvider';

import { useNotifications } from '../hooks/useNotifications';
import type { NotificationItem } from '../types/Notification';

dayjs.extend(relativeTime);

export default function NotificationBell(): JSX.Element {
    const router = useRouter();
    const { t } = useLocale();
    const [open, setOpen] = useState(false);
    const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead } = useNotifications();

    function handleSelect(item: NotificationItem): void {
        if (!item.isRead) {
            markAsRead.mutate(item.id);
        }
        setOpen(false);
        if (item.requestId) {
            router.push(requestsRoutes.pages.details(item.requestId));
        }
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative size-9" aria-label={t.common.notifications}>
                    <Bell className="size-4" />
                    {unreadCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground tabular-nums">
                            {unreadCount > 99 ? '99+' : unreadCount}
                        </span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0 sm:w-96">
                <div className="flex items-center justify-between border-b px-4 py-3">
                    <span className="text-sm font-semibold">{t.common.notifications}</span>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 gap-1 px-2 text-xs"
                            disabled={markAllAsRead.isPending}
                            onClick={() => markAllAsRead.mutate()}
                        >
                            <CheckCheck className="size-3.5" /> {t.common.markAllRead}
                        </Button>
                    )}
                </div>

                <div className="max-h-80 overflow-y-auto">
                    {isLoading ? (
                        <p className="p-4 text-center text-xs text-muted-foreground">{t.common.loadingNotifications}</p>
                    ) : notifications.length === 0 ? (
                        <p className="p-6 text-center text-xs text-muted-foreground">{t.common.noNotifications}</p>
                    ) : (
                        <ul className="divide-y">
                            {notifications.map((item) => (
                                <li key={item.id}>
                                    <button
                                        type="button"
                                        onClick={() => handleSelect(item)}
                                        className={cn(
                                            'flex w-full flex-col gap-0.5 px-4 py-3 text-start transition-colors hover:bg-muted/60',
                                            !item.isRead && 'bg-primary/5'
                                        )}
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold">{item.title}</span>
                                            <span className="shrink-0 text-[11px] text-muted-foreground">
                                                {dayjs(item.createdAt).fromNow()}
                                            </span>
                                        </div>
                                        <p className="line-clamp-2 text-xs text-muted-foreground">{item.message}</p>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}
