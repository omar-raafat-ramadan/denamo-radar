'use client';

import type { JSX } from 'react';
import { useId, useRef, useState } from 'react';

import { CloudUpload, FileText, Film, ImageIcon, X } from 'lucide-react';

import { cn } from '@/components/utils';

export type FileUploadRules = {
    minFiles: number;
    maxFiles: number;
    maxFileSize: number;
    /** MIME type → allowed extensions. */
    accept: Record<string, string[]>;
};

export type FileDropzoneProps = {
    value: File[];
    onChange: (files: File[]) => void;
    rules: FileUploadRules;
    title?: string;
    isInvalid?: boolean;
    isDisabled?: boolean;
    id?: string;
    className?: string;
};

export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${Number((bytes / (1024 * 1024)).toFixed(1))} MB`;
}

export function getAcceptedExtensions(rules: FileUploadRules): string[] {
    return Object.values(rules.accept).flat();
}

/** Returns a human-readable reason when the file breaks the rules, otherwise null. */
export function getFileError(file: File, rules: FileUploadRules): string | null {
    const extension = `.${file.name.split('.').pop()?.toLowerCase() ?? ''}`;
    const isAccepted = file.type in rules.accept || getAcceptedExtensions(rules).includes(extension);
    if (!isAccepted) return `${file.name} is not a supported file type.`;
    if (file.size > rules.maxFileSize) return `${file.name} is larger than ${formatFileSize(rules.maxFileSize)}.`;
    return null;
}

function FileIcon({ file }: { file: File }): JSX.Element {
    if (file.type.startsWith('image/')) return <ImageIcon />;
    if (file.type.startsWith('video/')) return <Film />;
    return <FileText />;
}

export default function FileDropzone({
    value,
    onChange,
    rules,
    title = 'Click to upload or drag and drop',
    isInvalid = false,
    isDisabled = false,
    id,
    className,
}: FileDropzoneProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const extensions = getAcceptedExtensions(rules);
    const isFull = value.length >= rules.maxFiles;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function addFiles(fileList: FileList | null): void {
        if (!fileList?.length) return;
        const existing = new Set(value.map((file) => `${file.name}-${file.size}`));
        const incoming = Array.from(fileList).filter((file) => !existing.has(`${file.name}-${file.size}`));
        onChange([...value, ...incoming]);
    }

    function removeFile(index: number): void {
        onChange(value.filter((_, fileIndex) => fileIndex !== index));
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className={cn('flex flex-col gap-3', className)}>
            <label
                htmlFor={inputId}
                onDragOver={(event) => {
                    event.preventDefault();
                    if (!isDisabled && !isFull) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                    if (!isDisabled && !isFull) addFiles(event.dataTransfer.files);
                }}
                aria-invalid={isInvalid}
                className={cn(
                    'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors',
                    'hover:border-primary/50 hover:bg-primary/5 has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50',
                    isDragging && 'border-primary bg-primary/5',
                    isInvalid && 'border-destructive/60',
                    (isDisabled || isFull) && 'pointer-events-none opacity-50'
                )}
            >
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CloudUpload className="size-5" />
                </span>
                <span className="text-sm font-medium">{isFull ? `Maximum of ${rules.maxFiles} files reached` : title}</span>
                <span className="text-xs text-muted-foreground">
                    {extensions.map((extension) => extension.slice(1).toUpperCase()).join(', ')}
                </span>
                <span className="text-xs text-muted-foreground">
                    Up to {rules.maxFiles} files · {formatFileSize(rules.maxFileSize)} per file
                </span>
                <input
                    ref={inputRef}
                    id={inputId}
                    type="file"
                    multiple
                    accept={extensions.join(',')}
                    disabled={isDisabled || isFull}
                    className="sr-only"
                    onChange={(event) => {
                        addFiles(event.target.files);
                        event.target.value = '';
                    }}
                />
            </label>

            {value.length > 0 && (
                <ul className="flex flex-col gap-2">
                    {value.map((file, index) => {
                        const error = getFileError(file, rules);
                        return (
                            <li
                                key={`${file.name}-${file.size}`}
                                className={cn(
                                    'flex items-center gap-3 rounded-lg border bg-background px-3 py-2',
                                    error && 'border-destructive/50 bg-destructive/5'
                                )}
                            >
                                <span
                                    className={cn(
                                        'flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground [&_svg]:size-4',
                                        error && 'bg-destructive/10 text-destructive'
                                    )}
                                >
                                    <FileIcon file={file} />
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col">
                                    <span className="truncate text-sm font-medium">{file.name}</span>
                                    <span className={cn('text-xs text-muted-foreground', error && 'text-destructive')}>
                                        {error ?? formatFileSize(file.size)}
                                    </span>
                                </span>
                                <button
                                    type="button"
                                    aria-label={`Remove ${file.name}`}
                                    onClick={() => removeFile(index)}
                                    className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                                >
                                    <X className="size-4" />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
