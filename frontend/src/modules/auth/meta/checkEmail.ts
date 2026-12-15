import type { Metadata } from 'next';

import { appConfig } from '@/config/appConfig';

export const checkEmailMetadata: Metadata = {
    title: `Check your email | ${appConfig.appInfo.title}`,
    description: 'Verify your email address to continue account setup.',
};
