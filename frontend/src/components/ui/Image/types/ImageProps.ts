import type { ComponentProps } from 'react';

import type NextImage from 'next/image';

import type { Adaptive } from '@/components/types/Adaptive';
import type { Opacity } from '@/components/types/Opacity';
import type { Padding } from '@/components/types/Padding';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';

import type { ImageAspectRatio } from './ImageAspectRatio';
import type { ImageLoadingState } from './ImageLoadingState';
import type { ImageObjectFit } from './ImageObjectFit';

export type ImageProps = Omit<ComponentProps<typeof NextImage>, 'objectFit' | 'width' | 'height'> & {
    // Core Image Properties
    objectFit?: Adaptive<ImageObjectFit>;
    aspectRatio?: Adaptive<ImageAspectRatio>;
    loadingState?: ImageLoadingState;

    // Sizing & Layout
    width?: number;
    height?: number;

    // Standard Styling Props
    radius?: Adaptive<Radius>;
    shadow?: Adaptive<Shadow>;
    opacity?: Adaptive<Opacity>;

    // Padding (following exact pattern)
    padding?: Adaptive<Padding>;
    sPadding?: Adaptive<Padding>;
    ePadding?: Adaptive<Padding>;
    tPadding?: Adaptive<Padding>;
    bPadding?: Adaptive<Padding>;
    hPadding?: Adaptive<Padding>;
    vPadding?: Adaptive<Padding>;

    // Standard Props
    className?: string;
    testId?: string;

    // Image-Specific Features
    lazy?: boolean;
    placeholder?: string;
    fallback?: string;
    onLoadingStateChange?: (state: ImageLoadingState) => void;
};
