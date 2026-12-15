export type AppConfig = {
    appInfo: {
        name: string;
        title: string;
        description: string;
    };
    env: {
        currentEnv: string | undefined;
        isDev: boolean;
        isTest: boolean;
        isProduction: boolean;
        apiBaseUrl: string;
    };
    appearance: {
        themes: Array<'system' | 'light' | 'dark'>;
        defaultTheme: 'system' | 'light' | 'dark';
        accentColor: string;
    };
    filter: {
        defaultPageQueryName: string;
        defaultPage: number;
        defaultPerPageQueryName: string;
        defaultPerPage: number;
        maxPerPage: number;
        defaultSortByQueryName: string;
        defaultSortBy: string;
        defaultOrderByQueryName: string;
        defaultOrderBy: 'asc' | 'desc';
        defaultSearchQueryName: string;
        defaultSearch: string;
        defaultSearchDebounceTime: number;
        baseFilters: string[];
    };
    formatter: {
        dateTime: string;
        date: string;
        time: string;
    };
    formValidation: {
        mode: 'onTouched' | 'onBlur' | 'onChange' | 'onSubmit' | 'all';
    };
    http: {
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: boolean;
                retry: number;
            };
        };
        get: {
            clearOnUnmount: boolean;
            refetchOnWindowFocus: boolean;
            retryCount: number;
        };
    };
    routes: {
        home: string;
        login: string;
        register: string;
    };
};
