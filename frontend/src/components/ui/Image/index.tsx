'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import clsx from 'clsx';
import type { StaticImport } from 'next/dist/shared/lib/get-img-props';
import NextImage from 'next/image';

import { componentsConfig } from '@/components/config';
import { testIds } from '@/components/constants/testIds';
import { composeAspectRatioClasses } from '@/components/functions/composeAspectRatioClasses';
import { composeBottomPaddingClasses } from '@/components/functions/composeBottomPaddingClasses';
import { composeEndPaddingClasses } from '@/components/functions/composeEndPaddingClasses';
import { composeHorizontalPaddingClasses } from '@/components/functions/composeHorizontalPaddingClasses';
import { composeObjectFitClasses } from '@/components/functions/composeObjectFitClasses';
import { composeOpacityClasses } from '@/components/functions/composeOpacityClasses';
import { composePaddingClasses } from '@/components/functions/composePaddingClasses';
import { composeRadiusClasses } from '@/components/functions/composeRadiusClasses';
import { composeShadowClasses } from '@/components/functions/composeShadowClasses';
import { composeStartPaddingClasses } from '@/components/functions/composeStartPaddingClasses';
import { composeTopPaddingClasses } from '@/components/functions/composeTopPaddingClasses';
import { composeVerticalPaddingClasses } from '@/components/functions/composeVerticalPaddingClasses';

import type { ImageLoadingState } from './types/ImageLoadingState';
import type { ImageProps } from './types/ImageProps';

export function Image({
    src,
    alt = '',
    objectFit = componentsConfig.image.objectFit,
    aspectRatio = componentsConfig.image.aspectRatio,
    width = componentsConfig.image.width,
    height = componentsConfig.image.height,
    radius = componentsConfig.image.radius,
    shadow = componentsConfig.image.shadow,
    opacity = componentsConfig.image.opacity,
    padding,
    sPadding,
    ePadding,
    tPadding,
    bPadding,
    hPadding,
    vPadding,
    lazy = componentsConfig.image.lazy,
    placeholder,
    fallback,
    onLoadingStateChange,
    className,
    testId = testIds.image.base,
    ...props
}: ImageProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: State Management
    // ----------------------------------------------------------------------------------------------------
    const [loadingState, setLoadingState] = useState<ImageLoadingState>('loading');
    const [currentSrc, setCurrentSrc] = useState<string | StaticImport>(src);
    const [hasError, setHasError] = useState<boolean>(false);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Effects
    // ----------------------------------------------------------------------------------------------------
    useEffect(() => {
        if (src) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setLoadingState('loading');
            setHasError(false);

            if (!placeholder) {
                setCurrentSrc(src);
            }
        }
    }, [src, placeholder]);

    useEffect(() => {
        if (onLoadingStateChange) {
            onLoadingStateChange(loadingState);
        }
    }, [loadingState, onLoadingStateChange]);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Variables
    // ----------------------------------------------------------------------------------------------------
    const imageBaseClasses = 'block max-w-full transition-opacity duration-300';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handleLoad(): void {
        setLoadingState('loaded');
        setHasError(false);

        if (placeholder && src) {
            setCurrentSrc(src as string);
        }
    }

    function handleError(): void {
        setLoadingState('error');
        setHasError(true);

        // Show fallback image if available
        if (fallback && currentSrc !== fallback) {
            setCurrentSrc(fallback);
        }
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Conditional Classes
    // ----------------------------------------------------------------------------------------------------
    const stateClasses = clsx({
        'opacity-50': loadingState === 'loading',
        'opacity-100': loadingState === 'loaded' && !hasError,
        'opacity-75': loadingState === 'error' || hasError,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <NextImage
            data-testid={testId}
            src={currentSrc}
            alt={alt}
            loading={lazy ? 'lazy' : 'eager'}
            width={width}
            height={height}
            className={clsx(
                // Base styles
                imageBaseClasses,

                // State classes
                stateClasses,

                // Composition classes
                composeAspectRatioClasses(aspectRatio),
                composeRadiusClasses(radius),
                composeShadowClasses(shadow),
                composeOpacityClasses(opacity),
                composeObjectFitClasses(objectFit),

                // Padding classes
                padding && composePaddingClasses(padding),
                sPadding && composeStartPaddingClasses(sPadding),
                ePadding && composeEndPaddingClasses(ePadding),
                tPadding && composeTopPaddingClasses(tPadding),
                bPadding && composeBottomPaddingClasses(bPadding),
                hPadding && composeHorizontalPaddingClasses(hPadding),
                vPadding && composeVerticalPaddingClasses(vPadding),

                // Custom classes
                className
            )}
            onLoad={handleLoad}
            onError={handleError}
            {...props}
        />
    );
}
