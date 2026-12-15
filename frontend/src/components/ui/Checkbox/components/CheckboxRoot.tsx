import type { ComponentProps, JSX } from 'react';

import { Root } from '@radix-ui/react-checkbox';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeSizeClasses } from '@/components/functions/composeSizeClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';
import { cn } from '@/components/utils';

export type CheckboxRootProps = ComponentProps<typeof Root> & {
    shadow?: Adaptive<Shadow>;
    borderRadius?: Adaptive<Radius>;
    borderColor?: Adaptive<Color>;
    size?: Adaptive<Size>;
    borderWidth?: Adaptive<BorderWidth>;
    backgroundColor?: Adaptive<Color>;
};

export default function CheckboxRoot({
    className,
    shadow,
    borderRadius,
    borderColor,
    size,
    borderWidth,
    backgroundColor,
    ...props
}: CheckboxRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants / Variables
    // ----------------------------------------------------------------------------------------------------
    const baseClasses =
        'peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Root
            data-slot="checkbox"
            data-testid={testIds.checkbox.root}
            className={cn(
                baseClasses,
                shadow && composeShadowClasses(shadow),
                borderRadius && composeRadiusClasses(borderRadius),
                borderColor && composeBorderColorClasses(borderColor),
                size && composeSizeClasses(size),
                borderWidth && composeBorderWidthClasses(borderWidth),
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                className
            )}
            {...props}
        />
    );
}
