'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Loader2Icon, MessageSquare, Send, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import UserChip from '@/components/ui/UserChip';
import { useLocale } from '@/i18n/LocaleProvider';
import { UserRole } from '@/modules/auth/enums/UserRole';
import useAuth from '@/modules/auth/hooks/useAuth';

import { useRequestComments } from '../../hooks/useRequestComments';

dayjs.extend(relativeTime);

export default function RequestComments({ requestId }: { requestId: string }): JSX.Element {
    const { t, locale } = useLocale();
    const { user } = useAuth();
    const { comments, isLoading, addComment, deleteComment } = useRequestComments(requestId);
    const [body, setBody] = useState('');

    function handleSubmit(e: React.FormEvent): void {
        e.preventDefault();
        const trimmed = body.trim();
        if (!trimmed || addComment.isPending) return;
        addComment.mutate(trimmed, {
            onSuccess: () => setBody(''),
        });
    }

    return (
        <section className="rounded-xl border bg-card p-5 shadow-xs sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3 border-b pb-3.5">
                <div className="flex items-center gap-2.5">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted/70 text-muted-foreground">
                        <MessageSquare className="size-4" aria-hidden />
                    </span>
                    <h2 className="text-sm font-semibold tracking-tight">{t.details.commentsTitle} ({comments.length})</h2>
                </div>
            </div>

            {isLoading ? (
                <p className="mb-4 text-xs text-muted-foreground">{t.details.loadingComments}</p>
            ) : comments.length === 0 ? (
                <p className="mb-4 text-xs text-muted-foreground">{t.details.noComments}</p>
            ) : (
                <ul className="mb-4 flex flex-col gap-3">
                    {comments.map((comment) => {
                        const canDelete = user && (comment.author.id === user.id || user.role === UserRole.ADMIN);
                        return (
                            <li key={comment.id} className="rounded-lg border bg-muted/30 p-3 text-sm">
                                <div className="mb-1.5 flex items-center justify-between gap-2">
                                    <UserChip name={comment.author.name || comment.author.email} />
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-muted-foreground">
                                            {dayjs(comment.createdAt).locale(locale).fromNow()}
                                        </span>
                                        {canDelete && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="size-7 text-muted-foreground hover:text-destructive"
                                                disabled={deleteComment.isPending}
                                                aria-label={t.details.deleteComment}
                                                onClick={() => deleteComment.mutate(comment.id)}
                                            >
                                                <Trash2 className="size-3.5" />
                                            </Button>
                                        )}
                                    </div>
                                </div>
                                <p className="whitespace-pre-wrap text-sm">{comment.body}</p>
                            </li>
                        );
                    })}
                </ul>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <textarea
                    rows={3}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder={t.details.commentPlaceholder}
                    maxLength={3000}
                    className="w-full rounded-lg border border-input bg-background p-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <div className="flex justify-end">
                    <Button type="submit" size="sm" disabled={addComment.isPending || !body.trim()}>
                        {addComment.isPending ? <Loader2Icon className="size-4 animate-spin" /> : <Send className="size-4" />}
                        {t.details.postComment}
                    </Button>
                </div>
            </form>
        </section>
    );
}
