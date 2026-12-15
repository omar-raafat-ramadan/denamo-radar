'use client';

import type { JSX } from 'react';

import { Download, FileSpreadsheet, FileText, Film, ImageIcon, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { formatFileSize } from '@/components/ui/FileDropzone';
import { cn } from '@/components/utils';

import { useRequestWorkflowActions } from '../hooks/useRequestWorkflowActions';
import type { RequestAttachment } from '../types/RequestDetails';

function getAttachmentIcon(mimeType: string): JSX.Element {
    if (mimeType.startsWith('image/')) return <ImageIcon className="size-5" />;
    if (mimeType.startsWith('video/')) return <Film className="size-5" />;
    if (mimeType.includes('sheet') || mimeType.includes('excel')) return <FileSpreadsheet className="size-5" />;
    return <FileText className="size-5" />;
}

type RequestAttachmentListProps = {
    requestId: string;
    attachments: RequestAttachment[];
    canDelete?: boolean;
    className?: string;
};

export default function RequestAttachmentList({
    requestId,
    attachments,
    canDelete = false,
    className,
}: RequestAttachmentListProps): JSX.Element {
    const { downloadAttachment, deleteAttachment } = useRequestWorkflowActions(requestId);

    return (
        <ul className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3', className)}>
            {attachments.map((attachment) => (
                <li
                    key={attachment.id}
                    className="flex items-center gap-3 rounded-lg border bg-background p-2.5 pe-3 transition-colors hover:bg-muted/40"
                >
                    <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground">
                        {getAttachmentIcon(attachment.mimeType)}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-medium" title={attachment.originalName}>
                            {attachment.originalName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {formatFileSize(attachment.size)} · {attachment.uploadedBy?.name || attachment.uploadedBy?.email}
                        </span>
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-8"
                            aria-label={`Download ${attachment.originalName}`}
                            onClick={() => void downloadAttachment(attachment.downloadUrl, attachment.originalName)}
                        >
                            <Download className="size-4" />
                        </Button>
                        {canDelete && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="size-8 text-destructive hover:text-destructive"
                                disabled={deleteAttachment.isPending}
                                aria-label={`Delete ${attachment.originalName}`}
                                onClick={() => deleteAttachment.mutate(attachment.id)}
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}
