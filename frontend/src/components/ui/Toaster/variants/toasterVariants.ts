import { cva } from 'class-variance-authority';

export const toasterVariants = cva('rounded-md border p-4 shadow-md transition-colors', {
    variants: {
        variant: {
            toast: 'bg-background !text-foreground !border-border',
            success: '!bg-green-600 !text-white !border-green-600',
            error: '!bg-destructive !text-white !border-destructive',
            warning: '!bg-yellow-500 !text-white !border-yellow-500',
            info: '!bg-blue-600 !text-white !border-blue-600',
        },
    },
    defaultVariants: {
        variant: 'toast',
    },
});
