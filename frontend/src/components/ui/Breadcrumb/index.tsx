import React, { type JSX } from 'react';

import { cn } from '@/components/utils';

import BreadcrumbItem from './components/BreadcrumbItem';
import BreadcrumbLink from './components/BreadcrumbLink';
import BreadcrumbList from './components/BreadcrumbList';
import BreadcrumbRoot from './components/BreadcrumbRoot';
import BreadcrumbSeparator from './components/BreadcrumbSeparator';
import type { BreadcrumbItem as BreadcrumbItemType } from './types/BreadcrumbItem';

export type BreadcrumbProps = {
    items: BreadcrumbItemType[];
    separator?: React.ReactNode;
};

export default function Breadcrumb({ items, separator }: BreadcrumbProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    return (
        <BreadcrumbRoot>
            <BreadcrumbList>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    return (
                        <React.Fragment key={item.id}>
                            <BreadcrumbItem className={cn(isLast && 'text-foreground')}>
                                {item.link ? <BreadcrumbLink href={item.link}>{item.title}</BreadcrumbLink> : <span>{item.title}</span>}
                            </BreadcrumbItem>
                            {index < items.length - 1 && <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>}
                        </React.Fragment>
                    );
                })}
            </BreadcrumbList>
        </BreadcrumbRoot>
    );
}
