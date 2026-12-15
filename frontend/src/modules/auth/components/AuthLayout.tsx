'use client';

import type { JSX, ReactNode } from 'react';

import { Radar } from 'lucide-react';

import LanguageSwitcher from '@/components/shared/LanguageSwitcher';
import Text from '@/components/ui/Text';
import { appConfig } from '@/config/appConfig';
import { cn } from '@/lib/utils';

import AuthWorkflowBackground from './AuthWorkflowBackground';

type AuthLayoutProps = {
    title: string;
    description?: string;
    children: ReactNode;
    showcase?: ReactNode;
    className?: string;
};

export default function AuthLayout({
    title,
    description,
    children,
    showcase,
    className,
}: AuthLayoutProps): JSX.Element {
    const card = (
        <div
            className={cn(
                'relative w-full',
                showcase ? 'h-full max-w-[520px]' : 'z-10 max-w-[480px]',
                className
            )}
        >
            {/* Soft enterprise halo framing the card */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[1.875rem] bg-gradient-to-b from-sky-300/20 via-blue-500/12 to-cyan-300/15 blur-xl"
            />

            {/* Refined white enterprise card */}
            <div className="auth-card-form relative flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/90 bg-white/[0.98] p-7 text-slate-900 shadow-[0_32px_72px_-16px_rgba(2,11,36,0.68),0_12px_28px_-10px_rgba(7,96,251,0.22)] backdrop-blur-xl sm:p-10">
                <div className="flex w-full flex-1 flex-col justify-between gap-7">
                    {/* Denamo Radar Brand & Heading (icon + title on the same line) */}
                    <div className="flex w-full flex-col gap-2.5">
                        <div className="flex items-center gap-3.5">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#042f8a] via-[#0760fb] to-[#1e88ff] text-white shadow-[0_10px_24px_-6px_rgba(7,96,251,0.55)] ring-4 ring-blue-50/90">
                                <Radar className="size-5.5" />
                            </div>
                            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2">
                                <Text className="text-[1.75rem] leading-tight font-bold tracking-[-0.025em] text-[#081d45] sm:text-[2rem]">
                                    {title}
                                </Text>
                                <div className="flex items-center gap-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1 text-[11px] font-semibold tracking-[0.05em] text-[#0750d8] uppercase">
                                        <span className="size-1.5 rounded-full bg-[#0760fb]" />
                                        {appConfig.appInfo.name}
                                    </span>
                                    <LanguageSwitcher className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50" />
                                </div>
                            </div>
                        </div>
                        {description && !showcase ? (
                            <Text className="text-[0.95rem] leading-relaxed text-slate-500 text-pretty">
                                {description}
                            </Text>
                        ) : null}
                    </div>

                    {/* Form / Auth Content */}
                    <div className="flex w-full flex-1 flex-col justify-center gap-9">
                        {description && showcase ? (
                            <Text className="text-[0.95rem] leading-relaxed text-slate-500 text-pretty">
                                {description}
                            </Text>
                        ) : null}
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10 lg:py-12 xl:px-14">
            <AuthWorkflowBackground showEdgeMotifs={!showcase} />

            {showcase ? (
                <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,520px)] lg:gap-12 xl:gap-16">
                    <div className="order-2 flex h-full flex-col justify-between lg:order-1">
                        {showcase}
                    </div>
                    <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
                        {card}
                    </div>
                </div>
            ) : (
                card
            )}
        </div>
    );
}
