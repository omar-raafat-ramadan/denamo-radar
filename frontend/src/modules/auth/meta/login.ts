import type { Metadata } from 'next';

import { appConfig } from '@/config/appConfig';

export const loginMetadata: Metadata = {
    title: `Sign in | ${appConfig.appInfo.title}`,
    description: 'Sign in to Denamo Radar with your company email and password.',
};
