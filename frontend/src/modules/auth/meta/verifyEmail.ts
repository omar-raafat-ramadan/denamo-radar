import type { Metadata } from 'next';

import { appConfig } from '@/config/appConfig';

export const verifyEmailMetadata: Metadata = {
    title: `Verify email | ${appConfig.appInfo.title}`,
    description: 'Confirm your company email address for Denamo Radar.',
};
