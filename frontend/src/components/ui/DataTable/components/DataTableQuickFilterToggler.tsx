import type { JSX } from 'react';

import { useQueryState } from 'nuqs';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/ToggleGroup';
import { appConfig } from '@/config/appConfig';

import type { DataTableQuickFilterTogglerProps } from '../types/DataTableQuickFilterTogglerProps';

export default function DataTableQuickFilterToggler({
    quickFilterItems,
    name,
    defaultValue,
    pageKey,
}: DataTableQuickFilterTogglerProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const resolvedPageKey = pageKey ?? appConfig.filter.defaultPageQueryName;

    const [selectedFilter, setSelectedFilter] = useQueryState<string>(name, {
        defaultValue,
        parse: (value): string => value,
        clearOnDefault: true,
        shallow: false,
    });

    const [, setPage] = useQueryState(resolvedPageKey, {
        defaultValue: 1,
        parse: Number,
        history: 'push',
        shallow: false,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <ToggleGroup
            type="single"
            variant="default"
            spacing={2}
            size="sm"
            className="flex-nowrap"
            value={selectedFilter}
            onValueChange={(value) => {
                setSelectedFilter(value);
                // Reset to page 1 when filter changes
                setPage(1);
            }}
        >
            {quickFilterItems.map((item) => (
                <ToggleGroupItem
                    key={String(item.value)}
                    value={String(item.value)}
                    aria-label={item.label}
                    className="data-[state=on]:bg-secondary data-[state=on]:*:[svg]:fill-accent-500 data-[state=on]:*:[svg]:stroke-accent-500 cursor-pointer"
                >
                    {item.icon}
                    {item.label}
                </ToggleGroupItem>
            ))}
        </ToggleGroup>
    );
}
