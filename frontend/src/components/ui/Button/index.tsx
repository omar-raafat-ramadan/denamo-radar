import type { JSX } from 'react';

import { Slot } from '@radix-ui/react-slot';
import { LockIcon } from 'lucide-react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeHoverBackgroundColorClasses } from '@/components/functions/composeHoverBackgroundColorClasses';
import { composeHoverFontColorClasses } from '@/components/functions/composeHoverFontColorClasses';
import { composeHoverOpacityClasses } from '@/components/functions/composeHoverOpacityClasses';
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
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';

import type { ButtonProps } from './types/ButtonProps';
import { buttonVariants } from './variants/buttonVariants';

export function Button({
    variant = componentsConfig.button.variant,
    size = componentsConfig.button.size,
    asChild,
    backgroundColor,
    hoverBackgroundColor,
    shadow,
    fontSize,
    fontWeight,
    fontColor,
    hoverFontColor,
    opacity,
    hoverOpacity,
    border,
    radius,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    prefixIcon,
    prefixIconColor = componentsConfig.button.prefixIconColor,
    prefixIconSize,
    suffixIcon,
    suffixIconColor = componentsConfig.button.suffixIconColor,
    suffixIconSize,
    type = componentsConfig.button.type,
    className,
    children,
    testId = testIds.button.base,
    disabledForPermission = false,
    disabledForPermissionTooltip = 'You do not have permission to perform this action',
    onClick,
    disabled,
    ...props
}: ButtonProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const Comp = asChild ? Slot : 'button';
    const isDisabled = disabledForPermission ? true : disabled;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    const buttonContent = (
        <Comp
            type={type}
            data-testid={testId}
            data-slot="button"
            aria-disabled={isDisabled}
            className={cn(
                'cursor-pointer',
                buttonVariants({
                    variant,
                    size,
                }),

                fontSize && composeFontSizeClasses(fontSize),
                fontColor && composeFontColorClasses(fontColor),
                fontWeight && composeFontWeightClasses(fontWeight),

                backgroundColor && composeBackgroundColorClasses(backgroundColor),

                hoverFontColor && composeHoverFontColorClasses(hoverFontColor),
                hoverBackgroundColor && composeHoverBackgroundColorClasses(hoverBackgroundColor),

                shadow && composeShadowClasses(shadow),
                radius && composeRadiusClasses(radius),

                padding && composePaddingClasses(padding),
                vPadding && composeVerticalPaddingClasses(vPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),

                border && composeBorderWidthClasses(border),

                opacity !== undefined && composeOpacityClasses(opacity),
                hoverOpacity !== undefined && composeHoverOpacityClasses(hoverOpacity),

                // custom classes
                className
            )}
            disabled={isDisabled}
            onClick={isDisabled ? undefined : onClick}
            {...props}
        >
            <HStack gap={2}>
                {disabledForPermission && <LockIcon className="size-4" />}
                {prefixIcon && <Icon testId={testIds.button.prefixIcon} icon={prefixIcon} color={prefixIconColor} size={prefixIconSize} />}
                {children}

                {suffixIcon && <Icon testId={testIds.button.suffixIcon} icon={suffixIcon} color={suffixIconColor} size={suffixIconSize} />}
            </HStack>
        </Comp>
    );

    if (disabledForPermission) {
        return (
            <Tooltip>
                <TooltipTrigger asChild>
                    <span className="inline-flex">{buttonContent}</span>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{disabledForPermissionTooltip}</p>
                </TooltipContent>
            </Tooltip>
        );
    }

    return buttonContent;
}
