import type { Metadata } from 'next';

import { appConfig } from '@/config/appConfig';

export const createPasswordMetadata: Metadata = {
    title: `Create password | ${appConfig.appInfo.title}`,
    description: 'Create a secure password for your Denamo Radar account.',
};
