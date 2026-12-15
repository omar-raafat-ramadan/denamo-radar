import type { Env } from './types';

export const env: Env = {
    currentEnv: process.env.NODE_ENV,
    isDev: process.env.NODE_ENV === 'development',
    isTest: process.env.NODE_ENV === 'test',
    isProduction: process.env.NODE_ENV === 'production',
    apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? '',
    appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? 'development',
    phoneDefaultCountry: process.env.NEXT_PUBLIC_PHONE_DEFAULT_COUNTRY ?? 'EG',
};
