'use client';

import type { JSX } from 'react';

import { Eye, Pencil } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/Tooltip';
import { cn } from '@/components/utils';
import useAuth from '@/modules/auth/hooks/useAuth';

import { getEditRestriction } from '../functions/requestPermissions';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { Request } from '../types/Request';

const iconButtonClasses = cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'size-8');

export default function RequestActions({ request }: { request: Request }): JSX.Element {
    const { user } = useAuth();
    const editRestriction = getEditRestriction(request, user);
    const canEdit = !editRestriction;
    const label = request.trackingId ?? request.id;

    return (
        <div className="flex items-center justify-end gap-1">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link href={requestsRoutes.pages.details(request.id)} aria-label={`View ${label}`} className={iconButtonClasses}>
                        <Eye />
                    </Link>
                </TooltipTrigger>
                <TooltipContent>View details</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                    {canEdit ? (
                        <Link href={requestsRoutes.pages.edit(request.id)} aria-label={`Edit ${label}`} className={iconButtonClasses}>
                            <Pencil />
                        </Link>
                    ) : (
                        <span tabIndex={0} className="inline-flex">
                            <Button variant="ghost" size="icon" className="size-8" disabled aria-label={`Edit ${label}`}>
                                <Pencil />
                            </Button>
                        </span>
                    )}
                </TooltipTrigger>
                <TooltipContent className="max-w-64 text-pretty">{editRestriction ?? 'Edit request'}</TooltipContent>
            </Tooltip>
        </div>
    );
}
