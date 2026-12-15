import type { JSX } from 'react';

import { Loader2 } from 'lucide-react';

import VStack from '@/components/layout/VStack';

import CardContent from '../Card/components/CardContent';
import CardDescription from '../Card/components/CardDescription';
import CardRoot from '../Card/components/CardRoot';
import CardTitle from '../Card/components/CardTitle';

type LoadingPlaceholderProps = {
    title?: string;
    description?: string;
    message?: string;
    action?: () => void;
    renderActionButton?: () => JSX.Element;
    actionText?: string;
    content?: React.ReactNode;
    footer?: React.ReactNode;
    image?: string;
    imageWidth?: number;
    imageHeight?: number;
    icon?: React.ReactNode;
};

export default function LoadingPlaceholder({
    title,
    description,
    // message,
    // action,
    // renderActionButton,
    // actionText,
    // content,
    // footer,
    // image,
    // imageWidth = 100,
    // imageHeight = 100,
    // icon,
}: LoadingPlaceholderProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------

    const defaultTitle = 'Loading...';
    const defaultDescription = 'Please wait while we load the data...';
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <CardRoot className="flex flex-1 m-4 items-center justify-center h-full">
            <CardContent className="flex flex-1 items-center justify-center h-full">
                <VStack gap={2} alignItems="center" justify="center">
                    <Loader2 className="w-12 h-12 animate-spin" />
                    <CardTitle>{title ?? defaultTitle}</CardTitle>
                    <CardDescription>{description ?? defaultDescription}</CardDescription>
                </VStack>
            </CardContent>
        </CardRoot>
    );
}
