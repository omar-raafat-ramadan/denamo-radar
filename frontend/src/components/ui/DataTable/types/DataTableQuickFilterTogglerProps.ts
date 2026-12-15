import type { QuickFilterItem } from './QuickFilterItem';

export type DataTableQuickFilterTogglerProps = {
    quickFilterItems: QuickFilterItem[];
    name: string;
    defaultValue: string;
    pageKey?: string;
};
