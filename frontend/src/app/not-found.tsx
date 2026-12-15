import type { JSX } from 'react';

import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { appConfig } from '@/config/appConfig';

export default function NotFoundPage(): JSX.Element {
    return (
        <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-4 px-4 text-center">
            <p className="text-sm font-medium text-muted-foreground">404</p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Page not found</h1>
            <p className="max-w-md text-sm text-muted-foreground text-pretty">
                The page you are looking for does not exist or has been moved.
            </p>
            <Button asChild>
                <Link href={appConfig.routes.home}>Back to home</Link>
            </Button>
        </main>
    );
}
