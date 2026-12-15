import type { JSX } from 'react';

import { Loader2Icon } from 'lucide-react';

import HStack from '@/components/layout/HStack';
import type { Adaptive } from '@/components/types/Adaptive';
import type { AlignItems } from '@/components/types/AlignItems';
import type { Justify } from '@/components/types/Justify';
import { Button } from '@/components/ui/Button';
import type { ButtonVariant } from '@/components/ui/Button/types/ButtonVariant';

type FormActionProps = {
    onCancel: () => void;
    isPending: boolean;
    isDisabled?: boolean;
    submitText?: string;
    cancelText?: string;
    justify?: Adaptive<Justify>;
    gap?: Adaptive<number>;
    alignItems?: Adaptive<AlignItems>;
    cancelVariant?: ButtonVariant;
    submitVariant?: ButtonVariant;
    containerClassName?: string;
    cancelClassName?: string;
    submitClassName?: string;
    canViewSubmit?: boolean;
    canSubmit?: boolean;
};

export default function FormAction({
    cancelText,
    submitText,
    onCancel,
    isPending,
    isDisabled = false,
    justify = 'end',
    gap = 2,
    alignItems = 'center',
    cancelVariant = 'outline',
    submitVariant = 'default',
    containerClassName,
    cancelClassName,
    submitClassName,
    canViewSubmit = true,
    canSubmit = true,
}: FormActionProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack justify={justify} alignItems={alignItems} gap={gap} className={containerClassName}>
            <Button type="button" variant={cancelVariant} className={cancelClassName} onClick={onCancel}>
                {cancelText ?? 'Cancel'}
            </Button>

            {canViewSubmit && (
                <Button type="submit" variant={submitVariant} disabled={isPending || isDisabled} disabledForPermission={!canSubmit} className={submitClassName}>
                    {isPending && <Loader2Icon className="size-4 animate-spin" />} {submitText ?? 'Save'}
                </Button>
            )}
        </HStack>
    );
}
