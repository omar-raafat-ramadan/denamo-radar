import type { JSX } from 'react';

import { Slot } from '@radix-ui/react-slot';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import HStack from '@/components/layout/HStack';
import { cn } from '@/components/utils';

import Icon from '../Icon';

import type { BadgeProps } from './types/BadgeProps';
import { badgeVariants } from './variants/badgeVariants';

export function Badge({
    variant = componentsConfig.badge.variant,
    asChild,
    backgroundColor,
    borderColor,
    opacity,
    shadow,
    fontSize,
    fontWeight,
    fontColor,
    radius,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    prefixIcon,
    prefixIconColor = componentsConfig.badge.prefixIconColor,
    prefixIconSize,
    suffixIcon,
    suffixIconColor = componentsConfig.badge.suffixIconColor,
    suffixIconSize,
    className,
    children,
    testId = testIds.badge.base,
    ...props
}: BadgeProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const Comp = asChild ? Slot : 'span';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Comp
            data-testid={testId}
            data-slot="badge"
            className={cn(
                // base styles,
                badgeVariants({ variant }),

                // Background color
                backgroundColor && composeBackgroundColorClasses(backgroundColor),

                // Border color
                borderColor && composeBorderColorClasses(borderColor),

                // Text styles
                fontSize && composeFontSizeClasses(fontSize),
                fontWeight && composeFontWeightClasses(fontWeight),
                fontColor && composeFontColorClasses(fontColor),

                // Padding
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                vPadding && composeVerticalPaddingClasses(vPadding),
                padding && composePaddingClasses(padding),

                // Shadow
                shadow && composeShadowClasses(shadow),

                // Radius
                radius && composeRadiusClasses(radius),

                // Opacity
                opacity && composeOpacityClasses(opacity),

                // custom classes
                className
            )}
            {...props}
        >
            {prefixIcon || suffixIcon ? (
                <HStack gap={2}>
                    {prefixIcon && <Icon icon={prefixIcon} color={prefixIconColor} size={prefixIconSize} />}
                    {children}
                    {suffixIcon && <Icon icon={suffixIcon} color={suffixIconColor} size={suffixIconSize} />}
                </HStack>
            ) : (
                children
            )}
        </Comp>
    );
}
