import type { JSX } from 'react';

import * as AvatarPrimitive from '@radix-ui/react-avatar';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import { composeFontSizeClasses } from '@/components/functions/composeFontSizeClasses';
import { composeFontWeightClasses } from '@/components/functions/composeFontWeightClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeSizeClasses } from '@/components/functions/composeSizeClasses';
import { isHexColorDark } from '@/components/functions/isHexColorDark';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';
import type { Opacity } from '@/components/types/Opacity';
import type { Padding } from '@/components/types/Padding';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';
import { cn } from '@/components/utils';

export type AvatarProps = {
    src?: string;
    name?: string;
    fallbackText?: string;
    size?: Adaptive<Size>;
    backgroundColor?: Adaptive<Color>;
    hexBackgroundColor?: string;
    fallbackTextColor?: Adaptive<Color>;
    opacity?: Adaptive<Opacity>;
    padding?: Adaptive<Padding>;
    radius?: Adaptive<Radius>;
    shadow?: Adaptive<Shadow>;
    textSize?: Adaptive<FontSize>;
    textWeight?: Adaptive<FontWeight>;
    className?: string;
    fallbackClassName?: string;
};

export default function Avatar({
    src,
    name,
    fallbackText,
    size,
    radius,
    shadow,
    backgroundColor,
    hexBackgroundColor,
    fallbackTextColor,
    opacity,
    padding,
    textSize,
    textWeight,
    className,
    fallbackClassName,
}: AvatarProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const baseStyles = 'relative flex shrink-0 overflow-hidden rounded-full';
    const avatarSize = size ?? (src ? 12: 11);
    const hexFallbackStyle = hexBackgroundColor
        ? { backgroundColor: hexBackgroundColor, color: isHexColorDark(hexBackgroundColor) ? '#ffffff' : undefined }
        : undefined;
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <AvatarPrimitive.Root
            data-testid={testIds.avatar.base}
            className={cn(
                baseStyles,
                composeSizeClasses(avatarSize),
                padding && composePaddingClasses(padding),
                radius && composeRadiusClasses(radius),
                shadow && composeShadowClasses(shadow),
                opacity !== undefined && composeOpacityClasses(opacity),
                className
            )}
        >
            <AvatarPrimitive.Image
                data-slot="avatar-image"
                data-testid={testIds.avatar.image}
                src={src}
                className={cn('w-full h-full object-cover', className)}
            />

            <AvatarPrimitive.Fallback
                data-testid={testIds.avatar.fallback}
                data-slot="avatar-fallback"
                style={hexFallbackStyle}
                className={cn(
                    'bg-muted flex size-full items-center text-base justify-center rounded-full',
                    backgroundColor && composeBackgroundColorClasses(backgroundColor),
                    textSize && composeFontSizeClasses(textSize),
                    textWeight && composeFontWeightClasses(textWeight),
                    fallbackTextColor && composeFontColorClasses(fallbackTextColor),
                    radius && composeRadiusClasses(radius),
                    fallbackClassName
                )}
            >
                {fallbackText ??
                    name
                        ?.split(' ')
                        .map((word) => word[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase() ??
                    ''}
            </AvatarPrimitive.Fallback>
        </AvatarPrimitive.Root>
    );
}
