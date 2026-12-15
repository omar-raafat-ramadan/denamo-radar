'use client';

import type { JSX } from 'react';
import { useEffect } from 'react';

import { useTheme } from 'next-themes';
import type { ToasterProps } from 'sonner';
import { Toaster as Sonner, toast } from 'sonner';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';

import type { CustomToasterProps } from './types/CustomToasterProps';
import { toasterVariants } from './variants/toasterVariants';

export default function Toaster({
    richColors = componentsConfig.toaster.richColors,
    closeButton = componentsConfig.toaster.closeButton,
    position = componentsConfig.toaster.position,
    testId = testIds.toaster.base,
    className,
    ...props
}: CustomToasterProps): JSX.Element {
    //------------------------------------------------------------------------------------------------
    //constants
    //------------------------------------------------------------------------------------------------
    const { theme = 'system' } = useTheme();

    // Add click-to-dismiss functionality
    useEffect(() => {
        function handleToastClick(event: MouseEvent): void {
            const target = event.target as HTMLElement;
            // Check if click is on a toast element (but not on action buttons)
            const toastElement = target.closest('[data-sonner-toast]');
            const actionButton = target.closest('[data-button]');
            
            if (toastElement && !actionButton) {
                // Get the toast ID from the element's id attribute
                const toastId = toastElement.id;
                if (toastId) {
                    toast.dismiss(toastId);
                }
            }
        }

        // Use a small delay to ensure the toaster is mounted
        const timeoutId = setTimeout(() => {
            document.addEventListener('click', handleToastClick, true);
        }, 100);

        return (): void => {
            clearTimeout(timeoutId);
            document.removeEventListener('click', handleToastClick, true);
        };
    }, []);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main UI Component
    // ----------------------------------------------------------------------------------------------------
    return (
        <Sonner
            data-testid={testId}
            theme={theme as ToasterProps['theme']}
            className={className}
            richColors={richColors}
            closeButton={closeButton}
            position={position}
            toastOptions={{
                classNames: {
                    toast: toasterVariants({ variant: 'toast' }),
                    title: 'font-medium leading-snug',
                    description: '!text-current opacity-90 text-xs leading-relaxed',
                    success: toasterVariants({ variant: 'success' }),
                    error: toasterVariants({ variant: 'error' }),
                    warning: toasterVariants({ variant: 'warning' }),
                    info: toasterVariants({ variant: 'info' }),
                },
            }}
            style={
                {
                    // Default toast styling
                    '--normal-bg': 'var(--popover)',
                    '--normal-text': 'var(--popover-foreground)',
                    '--normal-border': 'var(--border)',
                } as React.CSSProperties
            }
            {...props}
        />
    );
}
