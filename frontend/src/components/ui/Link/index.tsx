import type { JSX } from 'react';

import NextLink from 'next/link';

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
import { cn } from '@/components/utils';

import Icon from '../Icon';

import type { LinkProps } from './types/LinkProps';
import { linkVariants } from './variants/linkVariants';

export function Link({
    href,
    disabled,
    variant = componentsConfig.button.variant,
    backgroundColor,
    hoverBackgroundColor,
    opacity,
    hoverOpacity,
    shadow,
    fontSize,
    fontWeight,
    fontColor,
    hoverFontColor,
    prefixIcon,
    prefixIconColor = componentsConfig.link.prefixIconColor,
    prefixIconSize,
    suffixIcon,
    suffixIconColor = componentsConfig.link.suffixIconColor,
    suffixIconSize,
    radius,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    border,
    size,
    target = componentsConfig.link.target,
    className,
    children,
    testId = testIds.link.base,
    ...props
}: LinkProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <NextLink
            data-testid={testId}
            target={target}
            href={href}
            aria-disabled={disabled}
            className={cn(
                linkVariants({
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
            {...props}
        >
            {prefixIcon && <Icon testId={testIds.link.prefixIcon} icon={prefixIcon} color={prefixIconColor} size={prefixIconSize} />}

            {children}

            {suffixIcon && <Icon testId={testIds.link.suffixIcon} icon={suffixIcon} color={suffixIconColor} size={suffixIconSize} />}
        </NextLink>
    );
}
