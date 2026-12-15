import type { JSX } from 'react';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeFontAlignmentClasses } from '@/components/functions/composeFontAlignmentClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontDecorationClasses } from '@/components/functions/composeFontDecorationClasses';
import { composeFontFamilyClasses } from '@/components/functions/composeFontFamilyClasses';
import { composeFontOverflowClasses } from '@/components/functions/composeFontOverflowClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontStyleClasses } from '@/components/functions/composeFontStyleClasses';
import { composeFontTransformClasses } from '@/components/functions/composeFontTransformClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import { composeLetterSpacingClasses } from '@/components/functions/composeLetterSpacingClasses';
import { composeLineHeightClasses } from '@/components/functions/composeLineHeightClasses';
import { composeWidthClasses } from '@/components/functions/composeWidthClasses';
import HStack from '@/components/layout/HStack';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontAlignment } from '@/components/types/FontAlignment';
import type { FontDecoration } from '@/components/types/FontDecoration';
import type { FontFamily } from '@/components/types/FontFamily';
import type { FontOverflow } from '@/components/types/FontOverflow';
import type { FontSize } from '@/components/types/FontSize';
import type { FontStyle } from '@/components/types/FontStyle';
import type { FontTransform } from '@/components/types/FontTransform';
import type { FontWeight } from '@/components/types/FontWeight';
import type { IconType } from '@/components/types/IconType';
import type { LetterSpacing } from '@/components/types/LetterSpacing';
import type { LineHeight } from '@/components/types/LineHeight';
import type { Size } from '@/components/types/Size';
import type { TextElement } from '@/components/types/TextElement';
import type { Width } from '@/components/types/Width';
import { cn } from '@/components/utils';

import Icon from '../Icon';

import type { TextVariant } from './types/TextVariant';
import { textVariants } from './variants/textVariants';

export type TextProps = {
    children: React.ReactNode | string;
    variant?: TextVariant;
    element?: TextElement;
    family?: Adaptive<FontFamily>;
    size?: Adaptive<FontSize>;
    weight?: Adaptive<FontWeight>;
    hover?: boolean;
    color?: Adaptive<Color>;
    dynamicColor?: string;
    alignment?: Adaptive<FontAlignment>;
    width?: Adaptive<Width>;
    transform?: Adaptive<FontTransform>;
    decoration?: Adaptive<FontDecoration>;
    overflow?: Adaptive<FontOverflow>;
    style?: Adaptive<FontStyle>;
    letterSpacing?: Adaptive<LetterSpacing>;
    lineHeight?: Adaptive<LineHeight>;
    prefixIcon?: IconType;
    prefixIconColor?: Adaptive<Color>;
    prefixIconSize?: Adaptive<Size>;
    className?: string;
    testId?: string;
    prefixIconTestId?: string;
};

export default function Text({
    children,
    variant,
    element: Component = 'p',
    family = componentsConfig.text.family,
    size = componentsConfig.text.size,
    weight = componentsConfig.text.weight,
    color = componentsConfig.text.color,
    dynamicColor,
    hover = false,
    alignment = componentsConfig.text.alignment,
    width = componentsConfig.text.width,
    style = componentsConfig.text.style,
    letterSpacing = componentsConfig.text.letterSpacing,
    lineHeight = componentsConfig.text.lineHeight,
    transform = componentsConfig.text.transform,
    decoration,
    overflow,
    prefixIcon,
    prefixIconColor,
    prefixIconSize,
    className,
    testId = testIds.text.base,
    prefixIconTestId = testIds.text.prefixIcon,
}: TextProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Component
            data-testid={testId}
            className={cn(
                variant && textVariants({ variant }),
                composeFontSizeClasses(size),
                composeFontWeightClasses(weight),
                composeFontColorClasses(color),
                composeFontAlignmentClasses(alignment),
                composeWidthClasses(width),
                composeFontFamilyClasses(family),
                composeFontTransformClasses(transform),
                composeFontStyleClasses(style),
                composeLetterSpacingClasses(letterSpacing),
                composeLineHeightClasses(lineHeight),
                decoration && composeFontDecorationClasses(decoration),
                overflow && composeFontOverflowClasses(overflow),
                hover && ['hover:underline', 'group-hover:underline'],
                className
            )}
            style={{ color: dynamicColor }}
        >
            {prefixIcon ? (
                <HStack className="gap-2" alignItems="start">
                    <Icon icon={prefixIcon} color={prefixIconColor} size={prefixIconSize} className="mt-1" testId={prefixIconTestId} />
                    {children}
                </HStack>
            ) : (
                children
            )}
        </Component>
    );
}
