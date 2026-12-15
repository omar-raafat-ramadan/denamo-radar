import type { JSX } from 'react';

import { Box } from 'lucide-react';
import Image from 'next/image';


import { Button } from '../Button';

import EmptyContent from './components/EmptyContent';
import EmptyDescription from './components/EmptyDescription';
import EmptyHeader from './components/EmptyHeader';
import EmptyMedia from './components/EmptyMedia';
import EmptyRoot from './components/EmptyRoot';
import EmptyTitle from './components/EmptyTitle';

type EmptyProps = {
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

export default function Empty({
    title,
    description,
    message,
    action,
    renderActionButton,
    actionText,
    content,
    footer,
    image,
    imageWidth = 100,
    imageHeight = 100,
    icon,
}: EmptyProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const defaultTitle = 'No data found';
    const defaultDescription = 'No data found here, please try again later.';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Mini UI
    // ----------------------------------------------------------------------------------------------------
    function renderMedia(): JSX.Element | null {
        if (image) {
            return (
                <EmptyMedia variant="default">
                    <Image src={image} alt={title ?? ''} width={imageWidth} height={imageHeight} />
                </EmptyMedia>
            );
        }
        if (icon) {
            return <EmptyMedia variant="icon">{icon}</EmptyMedia>;
        }
        return (
            <EmptyMedia variant="icon">
                <Box />
            </EmptyMedia>
        );
    }

    function renderContent(): JSX.Element | null {
        if (content) {
            return <EmptyContent>{content}</EmptyContent>;
        }
        if (message) {
            return <EmptyContent>{message}</EmptyContent>;
        }
        return null;
    }
    function renderAction(): JSX.Element | null {
        if (renderActionButton) {
            return renderActionButton();
        }
        if (action) {
            return <Button onClick={action}>{actionText ?? 'Learn More'}</Button>;
        }
        return null;
    }
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <EmptyRoot>
            <EmptyHeader>
                {renderMedia()}
                <EmptyTitle>{title ?? defaultTitle}</EmptyTitle>
                <EmptyDescription>{description ?? defaultDescription}</EmptyDescription>
            </EmptyHeader>
            {renderContent()}
            {renderAction()}
            {footer}
        </EmptyRoot>
    );
}
