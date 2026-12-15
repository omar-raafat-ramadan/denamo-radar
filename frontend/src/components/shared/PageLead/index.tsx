import type { JSX, ReactNode } from 'react';

import clsx from 'clsx';

import HStack from '@/components/layout/HStack';
import Text from '@/components/ui/Text';

type PageLeadProps = {
    title?: string;
    children?: ReactNode;
    className?: string;
};

export default function PageLead({ children, title, className }: PageLeadProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack justify="between" className={clsx('w-full min-w-0 gap-3 bg-sidebar p-4', className)}>
            <Text size="2xl" weight="semibold" className="min-w-0 truncate">
                {title}
            </Text>
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">{children}</div>
        </HStack>
    );
}
