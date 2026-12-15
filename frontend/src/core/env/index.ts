import type { Env } from './types';

const isProduction = process.env.NODE_ENV === 'production';

export const env: Env = {
    currentEnv: process.env.NODE_ENV,
    isDev: process.env.NODE_ENV === 'development',
    isTest: process.env.NODE_ENV === 'test',
    isProduction,
    apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? '',
    appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? 'development',
    phoneDefaultCountry: process.env.NEXT_PUBLIC_PHONE_DEFAULT_COUNTRY ?? 'EG',
};
