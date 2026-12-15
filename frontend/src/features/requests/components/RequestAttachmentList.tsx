import type { JSX } from 'react';

import { ExternalLink, FileSpreadsheet, FileText, Film, ImageIcon } from 'lucide-react';

import { formatFileSize } from '@/components/ui/FileDropzone';
import { cn } from '@/components/utils';

import type { RequestAttachment } from '../types/RequestDetails';

function getAttachmentIcon(mimeType: string): JSX.Element {
    if (mimeType.startsWith('image/')) return <ImageIcon className="size-5" />;
    if (mimeType.startsWith('video/')) return <Film className="size-5" />;
    if (mimeType.includes('sheet') || mimeType.includes('excel')) return <FileSpreadsheet className="size-5" />;
    return <FileText className="size-5" />;
}

type RequestAttachmentListProps = {
    attachments: RequestAttachment[];
    className?: string;
};

export default function RequestAttachmentList({ attachments, className }: RequestAttachmentListProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <ul className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3', className)}>
            {attachments.map((attachment) => {
                const isImage = attachment.mimeType.startsWith('image/') && attachment.url;
                const content = (
                    <>
                        <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground">
                            {isImage ? (
                                // eslint-disable-next-line @next/next/no-img-element -- local object URLs can't go through next/image
                                <img src={attachment.url ?? ''} alt="" className="size-full object-cover" />
                            ) : (
                                getAttachmentIcon(attachment.mimeType)
                            )}
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col">
                            <span className="truncate text-sm font-medium">{attachment.name}</span>
                            <span className="text-xs text-muted-foreground">
                                {formatFileSize(attachment.size)} · {attachment.category === 'evidence' ? 'Evidence' : 'Supporting material'}
                            </span>
                        </span>
                        {attachment.url && <ExternalLink className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
                    </>
                );

                return (
                    <li key={attachment.id}>
                        {attachment.url ? (
                            <a
                                href={attachment.url}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 rounded-lg border bg-background p-2.5 pe-3 transition-colors hover:bg-muted/50"
                            >
                                {content}
                            </a>
                        ) : (
                            <div className="flex items-center gap-3 rounded-lg border bg-background p-2.5 pe-3">{content}</div>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
