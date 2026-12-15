import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';
import { composeBackgroundColorClasses } from '@/components/functions/composeBackgroundColorClasses';
import { composeBorderColorClasses } from '@/components/functions/composeBorderColorClasses';
import { composeBorderWidthClasses } from '@/components/functions/composeBorderWidthClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import { cn } from '@/components/utils';

export type CardRootProps = React.ComponentProps<'div'> & {
    backgroundColor?: Adaptive<Color>;
    borderRadius?: Adaptive<Radius>;
    borderWidth?: Adaptive<BorderWidth>;
    borderColor?: Adaptive<Color>;
    shadow?: Adaptive<Shadow>;
    padding?: Adaptive<PaddingSize>;
    sPadding?: Adaptive<PaddingSize>;
    ePadding?: Adaptive<PaddingSize>;
    tPadding?: Adaptive<PaddingSize>;
    bPadding?: Adaptive<PaddingSize>;
    vPadding?: Adaptive<PaddingSize>;
    hPadding?: Adaptive<PaddingSize>;
    className?: string;
    testId?: string;
};

export default function CardRoot({
    backgroundColor,
    borderRadius,
    borderWidth,
    borderColor,
    shadow,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    vPadding,
    hPadding,
    className,
    testId = testIds.card.root,
    ...props
}: CardRootProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const baseClasses = 'bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div
            data-slot="card-title"
            data-testid={testId}
            className={cn(
                baseClasses,
                backgroundColor && composeBackgroundColorClasses(backgroundColor),
                borderRadius && composeRadiusClasses(borderRadius),
                borderWidth && composeBorderWidthClasses(borderWidth),
                borderColor && composeBorderColorClasses(borderColor),
                shadow && composeShadowClasses(shadow),
                padding && composePaddingClasses(padding),
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                vPadding && composeVerticalPaddingClasses(vPadding),
                className
            )}
            {...props}
        />
    );
}
