import { notFound } from 'next/navigation';
import type { JSX } from 'react';

import { env } from '@/core/env';

import UiShowcaseClient from './UiShowcaseClient';

export default function UiShowcasePage(): JSX.Element {
    if (env.isProduction || env.appEnv === 'production') {
        notFound();
    }

    return <UiShowcaseClient />;
}
