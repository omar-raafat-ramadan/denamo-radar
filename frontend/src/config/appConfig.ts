import type { AppConfig } from '@/config/types/AppConfig';
import { env } from '@/core/env';

export const appConfig: AppConfig = {
    appInfo: {
        name: 'Denamo Radar',
        title: 'Denamo Radar',
        description: 'Request and workflow management for Denamo',
    },
    env: {
        currentEnv: env.currentEnv,
        isDev: env.isDev,
        isTest: env.isTest,
        isProduction: env.isProduction,
        apiBaseUrl: env.apiBaseUrl,
    },
    appearance: {
        themes: ['system', 'light', 'dark'],
        defaultTheme: 'light',
        accentColor: '#0760FB',
    },
    filter: {
        defaultPageQueryName: 'page',
        defaultPage: 1,
        defaultPerPageQueryName: 'per_page',
        defaultPerPage: 10,
        maxPerPage: 1000,
        defaultSortByQueryName: 'sort_by',
        defaultSortBy: 'created_at',
        defaultOrderByQueryName: 'order_by',
        defaultOrderBy: 'desc',
        defaultSearchQueryName: 'search',
        defaultSearch: '',
        defaultSearchDebounceTime: 400,
        baseFilters: ['page', 'per_page', 'sort_by', 'order_by', 'search'],
    },
    formatter: {
        dateTime: 'D MMM YYYY - hh:mm a',
        date: 'D MMM YYYY',
        time: 'hh:mm A',
    },
    formValidation: {
        mode: 'onTouched',
    },
    http: {
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
                retry: 0,
            },
        },
        get: {
            clearOnUnmount: false,
            refetchOnWindowFocus: false,
            retryCount: 0,
        },
    },
    routes: {
        home: '/',
        login: '/login',
        register: '/register',
    },
};
