import type { FilterSchema } from '@/core/filters/types/FilterSchema';

import { appConfig } from '@/config/appConfig';

export const filterParams = {
    page: { key: 'page', apiKey: 'page', defaultValue: appConfig.filter.defaultPage },
    perPage: { key: 'per_page', apiKey: 'per_page', defaultValue: appConfig.filter.defaultPerPage },
    sortBy: { key: 'sort_by', apiKey: 'sort_by', defaultValue: 'updated_at' },
    orderBy: { key: 'order_by', apiKey: 'order_by', defaultValue: appConfig.filter.defaultOrderBy },
    search: { key: 'search', apiKey: 'search', defaultValue: null },
    scope: { key: 'scope', apiKey: 'scope', defaultValue: 'mine' },
    type: { key: 'type', apiKey: 'type', defaultValue: null },
    status: { key: 'status', apiKey: 'status', defaultValue: null },
    gearModule: { key: 'gear_module', apiKey: 'gear_module', defaultValue: null },
    businessImpact: { key: 'business_impact', apiKey: 'business_impact', defaultValue: null },
    statusGroup: { key: 'status_group', apiKey: 'status_group', defaultValue: null },
    createdFrom: { key: 'created_from', apiKey: 'created_from', defaultValue: null },
    createdTo: { key: 'created_to', apiKey: 'created_to', defaultValue: null },
} satisfies FilterSchema;

export type RequestsFilterParams = typeof filterParams;
