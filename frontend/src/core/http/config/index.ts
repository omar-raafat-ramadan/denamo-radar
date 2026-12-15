import { QueryClient } from '@tanstack/react-query';

import { appConfig } from '@/config/appConfig';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: appConfig.http.defaultOptions.queries.refetchOnWindowFocus,
            retry: appConfig.http.defaultOptions.queries.retry,
        },
    },
});
