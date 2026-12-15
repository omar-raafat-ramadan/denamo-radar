import * as React from 'react';
import type { JSX } from 'react';

import type { VariantProps } from 'class-variance-authority';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { IconType } from '@/components/types/IconType';
import type { Opacity } from '@/components/types/Opacity';
import type { Padding } from '@/components/types/Padding';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import type { Size } from '@/components/types/Size';
import { cn } from '@/components/utils';
import appIcons from '@/constants/appIcons';

import { Button } from '../Button';
import Icon from '../Icon';

import type { AlertDescriptionProps } from './components/AlertDescription';
import AlertDescription from './components/AlertDescription';
import type { AlertTitleProps } from './components/AlertTitle';
import AlertTitle from './components/AlertTitle';
import { alertVariants } from './variants/alertVariants';

export type AlertProps = React.ComponentProps<'div'> &
    VariantProps<typeof alertVariants> &
    AlertTitleProps &
    AlertDescriptionProps & {
        title?: string;
        description?: string;
        backgroundColor?: Adaptive<Color>;
        backgroundOpacity?: Adaptive<Opacity>;
        icon?: IconType;
        iconSize?: Adaptive<Size>;
        iconColor?: Adaptive<Color>;
        padding?: Adaptive<Padding>;
        sPadding?: Adaptive<Padding>;
        ePadding?: Adaptive<Padding>;
        tPadding?: Adaptive<Padding>;
        bPadding?: Adaptive<Padding>;
        hPadding?: Adaptive<Padding>;
        vPadding?: Adaptive<Padding>;
        hasBorder?: boolean;
        borderRadius?: Adaptive<Radius>;
        borderWidth?: Adaptive<BorderWidth>;
        borderColor?: Adaptive<Color>;
        shadow?: Adaptive<Shadow>;
        hasCloseButton?: Adaptive<boolean>;
        onclose?: () => void;
        closeButtonColor?: Adaptive<Color>;
        className?: string;
        testId?: string;
    };

export default function Alert({
    variant,
    title,
    description,
    backgroundColor,
    backgroundOpacity,
    borderColor,
    borderWidth,
    borderRadius,
    children,
    icon,
    iconSize,
    iconColor,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    shadow,
    hasCloseButton,
    closeButtonColor,
    onclose,
    className,
    testId = testIds.alert.base,
    ...props
}: AlertProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="alert"
            data-testid={testId}
            role="alert"
            className={cn(
                alertVariants({ variant }),
                borderRadius && composeRadiusClasses(borderRadius),
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                backgroundOpacity !== undefined && composeOpacityClasses(backgroundOpacity),
                borderColor && composeBorderColorClasses(borderColor),
                borderWidth && composeBorderWidthClasses(borderWidth),
                padding && !hPadding && !vPadding && !sPadding && !ePadding && !tPadding && !bPadding && composePaddingClasses(padding),
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                vPadding && composeVerticalPaddingClasses(vPadding),
                shadow && composeShadowClasses(shadow),
                className
            )}
            {...props}
        >
            {hasCloseButton && (
                <Button testId={testIds.alert.button} variant="link" className="absolute top-0 right-0 h-auto p-1" onClick={onclose}>
                    <Icon icon={appIcons.close} size={7} color={closeButtonColor} />
                </Button>
            )}
            {icon && <Icon testId={testIds.alert.icon} icon={icon} size={iconSize} color={iconColor} />}
            {title && <AlertTitle {...props}>{title}</AlertTitle>}
            {description && <AlertDescription {...props}>{description}</AlertDescription>}
            {children}
        </div>
    );
}

export { Alert, AlertDescription, AlertTitle };
