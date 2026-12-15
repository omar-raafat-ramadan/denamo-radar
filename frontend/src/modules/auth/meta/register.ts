import type { Metadata } from 'next';

import { appConfig } from '@/config/appConfig';

export const registerMetadata: Metadata = {
    title: `Register | ${appConfig.appInfo.title}`,
    description: 'Register for Denamo Radar using your company email and department.',
};
