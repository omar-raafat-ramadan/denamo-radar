import type { FilterSchema } from '@/core/filters/types/FilterSchema';

import { appConfig } from '@/config/appConfig';

export const filterParams = {
    page: { key: 'page', apiKey: 'page', defaultValue: appConfig.filter.defaultPage },
    perPage: { key: 'limit', apiKey: 'limit', defaultValue: 20 },
    search: { key: 'search', apiKey: 'search', defaultValue: null },
    scope: { key: 'scope', apiKey: 'scope', defaultValue: 'mine' },
    type: { key: 'type', apiKey: 'type', defaultValue: null },
    status: { key: 'status', apiKey: 'status', defaultValue: null },
    gearModuleId: { key: 'gearModuleId', apiKey: 'gearModuleId', defaultValue: null },
} satisfies FilterSchema;

export type RequestsFilterParams = typeof filterParams;
