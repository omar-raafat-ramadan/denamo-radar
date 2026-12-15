'use client';

import type { FormEvent, JSX, ReactNode } from 'react';

import { Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { useLocale } from '@/i18n/LocaleProvider';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { cn } from '@/components/utils';

import type { RequestPriority, TechnicalSeverity } from '../../../types/Request';

export const SEVERITY_OPTIONS: TechnicalSeverity[] = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
export const PRIORITY_OPTIONS: RequestPriority[] = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

export const NATIVE_SELECT_CLASS = 'h-9 rounded-md border border-input bg-background px-3 text-sm';
export const NATIVE_TEXTAREA_CLASS = 'rounded-md border border-input bg-background p-2.5 text-sm';

type WorkflowFormDialogProps = {
    open: boolean;
    onClose: () => void;
    title: string;
    description: string;
    onSubmit: (e: FormEvent) => void;
    submitLabel: string;
    isPending: boolean;
    submitDisabled?: boolean;
    submitVariant?: 'default' | 'destructive';
    size?: 'md' | 'lg';
    children: ReactNode;
};

export function WorkflowFormDialog({
    open,
    onClose,
    title,
    description,
    onSubmit,
    submitLabel,
    isPending,
    submitDisabled = false,
    submitVariant = 'default',
    size = 'md',
    children,
}: WorkflowFormDialogProps): JSX.Element {
    const { t } = useLocale();
    return (
        <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent
                className={cn(size === 'lg' ? 'max-h-[90dvh] overflow-y-auto sm:max-w-lg' : 'sm:max-w-md')}
            >
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                        <DialogDescription>{description}</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 text-sm">{children}</div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            {t.common.cancel}
                        </Button>
                        <Button type="submit" variant={submitVariant} disabled={isPending || submitDisabled}>
                            {isPending && <Loader2Icon className="size-4 animate-spin" />}
                            {submitLabel}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

type FieldLabelProps = {
    label: string;
    children: ReactNode;
};

export function WorkflowField({ label, children }: FieldLabelProps): JSX.Element {
    return (
        <label className="flex flex-col gap-1 font-medium">
            {label}
            {children}
        </label>
    );
}

type WorkflowCheckboxProps = {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    required?: boolean;
};

export function WorkflowCheckbox({ label, checked, onChange, required = false }: WorkflowCheckboxProps): JSX.Element {
    return (
        <label className="flex items-center gap-2 font-medium">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                required={required}
                className="size-4 rounded border-input"
            />
            {label}
        </label>
    );
}
