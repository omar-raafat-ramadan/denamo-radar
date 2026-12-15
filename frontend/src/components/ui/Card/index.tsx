import type { JSX, ReactNode } from 'react';

import CardAction from './components/CardAction';
import CardContent from './components/CardContent';
import CardDescription from './components/CardDescription';
import CardFooter from './components/CardFooter';
import CardHeader from './components/CardHeader';
import type { CardRootProps } from './components/CardRoot';
import CardRoot from './components/CardRoot';
import CardTitle from './components/CardTitle';

export type CardProps = Omit<CardRootProps, 'title' | 'content'> & {
    title?: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
    content?: ReactNode;
    footer?: ReactNode;
};

/**
 * Fixed vs Gear: title/description/content/footer are actually rendered as children.
 * Gear destructured them and never passed them into CardTitle/CardDescription.
 */
export default function Card({
    title,
    description,
    action,
    content,
    footer,
    children,
    className,
    ...props
}: CardProps): JSX.Element {
    return (
        <CardRoot className={className} {...props}>
            {(title || description || action) && (
                <CardHeader>
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        {title ? <CardTitle className="truncate">{title}</CardTitle> : null}
                        {description ? <CardDescription className="text-pretty">{description}</CardDescription> : null}
                    </div>
                    {action ? <CardAction>{action}</CardAction> : null}
                </CardHeader>
            )}
            {content ? <CardContent className="min-w-0">{content}</CardContent> : null}
            {children}
            {footer ? <CardFooter>{footer}</CardFooter> : null}
        </CardRoot>
    );
}
