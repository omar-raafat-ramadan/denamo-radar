'use client';

import type { JSX } from 'react';

import {
    Bug,
    CheckCircle2,
    Code2,
    Cpu,
    FileText,
    FlaskConical,
    SearchCheck,
    Sparkles,
} from 'lucide-react';

const WORKFLOW_STAGES = [
    { id: 'submit', label: 'Submit', icon: FileText, state: 'done' as const },
    { id: 'review', label: 'Review', icon: SearchCheck, state: 'done' as const },
    { id: 'assessment', label: 'Tech Assess', icon: Cpu, state: 'done' as const },
    { id: 'development', label: 'Development', icon: Code2, state: 'active' as const },
    { id: 'testing', label: 'Testing', icon: FlaskConical, state: 'upcoming' as const },
    { id: 'production', label: 'Production', icon: CheckCircle2, state: 'upcoming' as const },
] as const;

const EXAMPLE_REQUESTS = [
    {
        id: 'bug-warehouse',
        type: 'Bug Report',
        team: 'Warehouse Operations',
        summary: 'Barcode scan sync delay at dispatch dock',
        status: 'Under Review',
        icon: Bug,
        badgeClass: 'border-amber-300/35 bg-amber-400/15 text-amber-100',
        iconClass: 'bg-amber-400/15 text-amber-200',
    },
    {
        id: 'feature-sales',
        type: 'Feature Request',
        team: 'Sales Dashboard',
        summary: 'Regional margin breakdown by territory',
        status: 'In Development',
        icon: Sparkles,
        badgeClass: 'border-sky-300/40 bg-sky-400/20 text-sky-100',
        iconClass: 'bg-sky-400/20 text-sky-100',
    },
] as const;

const PLATFORM_PILLARS = [
    'Operational Defect Reporting',
    'Structured Approval Routing',
    'End-to-End Delivery Tracking',
] as const;

/**
 * Enterprise introduction and illustrative workflow visual for the Denamo Radar
 * Login and Register pages.
 */
export default function LoginShowcase(): JSX.Element {
    return (
        <section
            aria-label="About Denamo Radar"
            className="flex h-full w-full flex-col justify-between gap-5 text-white lg:gap-6"
        >
            {/* Brand badge with subtle radar emblem */}
            <div className="flex items-center gap-3.5">
                <div
                    aria-hidden="true"
                    className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl border border-sky-300/25 bg-white/[0.08] backdrop-blur-md"
                >
                    <span className="absolute inset-1.5 rounded-full border border-sky-300/25" />
                    <span className="absolute inset-3.5 rounded-full border border-sky-200/35" />
                    <span
                        className="login-radar-sweep absolute inset-1.5 rounded-full"
                        style={{
                            background:
                                'conic-gradient(from 0deg, rgba(125,211,252,0.55) 0deg, rgba(125,211,252,0.08) 55deg, transparent 75deg)',
                        }}
                    />
                    <span className="relative size-2.5 rounded-full bg-sky-200 shadow-[0_0_10px_rgba(186,230,253,0.9)]" />
                </div>
                <span className="inline-flex items-center rounded-full border border-sky-200/25 bg-white/[0.08] px-3.5 py-1.5 text-xs font-medium tracking-wide text-sky-100 backdrop-blur-md sm:text-sm">
                    Internal Request &amp; Workflow Platform
                </span>
            </div>

            {/* Headline & concise value proposition */}
            <div className="flex flex-col gap-4">
                <h1 className="max-w-[600px] text-3xl font-bold tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-5xl xl:text-[3.25rem] xl:leading-[1.08]">
                    Turn Every Request Into Progress.
                </h1>
                <p className="max-w-[560px] text-base leading-relaxed text-sky-100/85 text-pretty sm:text-lg">
                    One place for Operations, Commercial, Product, and Technology teams to report
                    operational defects, submit ideas, and track every request from submission to
                    production delivery.
                </p>
            </div>

            {/* Animated 6-stage Denamo Radar workflow journey */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-wider text-sky-100 uppercase sm:text-[13px]">
                        Request Lifecycle
                    </span>
                    <span className="text-xs text-sky-200/75">Ownership &amp; delivery visibility</span>
                </div>

                <div className="relative">
                    {/* Connecting track (visible on sm+) */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-5 right-7 left-7 hidden h-0.5 overflow-hidden rounded-full bg-white/15 sm:block"
                    >
                        <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-sky-300/75 to-blue-300/95" />
                        <div className="login-workflow-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent" />
                    </div>

                    <ol className="relative grid grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-2">
                        {WORKFLOW_STAGES.map((stage) => {
                            const Icon = stage.icon;
                            const isActive = stage.state === 'active';
                            const isDone = stage.state === 'done';

                            return (
                                <li
                                    key={stage.id}
                                    className="flex flex-col items-center gap-2 text-center"
                                >
                                    <div
                                        className={`relative z-10 flex size-10 items-center justify-center rounded-full border transition-colors ${
                                            isActive
                                                ? 'login-stage-glow border-sky-200 bg-[#0760fb] text-white'
                                                : isDone
                                                  ? 'border-sky-300/60 bg-[#15469e] text-sky-50'
                                                  : 'border-white/25 bg-[#102c66] text-sky-100/80'
                                        }`}
                                    >
                                        <Icon className="size-4" aria-hidden="true" />
                                    </div>
                                    <span
                                        className={`text-xs font-medium leading-tight ${
                                            isActive ? 'text-white' : 'text-sky-100/80'
                                        }`}
                                    >
                                        {stage.label}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>

            {/* Illustrative example request cards */}
            <div className="flex flex-col gap-3">
                <span className="text-xs font-medium tracking-wide text-sky-200/75 uppercase">
                    Illustrative workflow examples
                </span>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {EXAMPLE_REQUESTS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.id}
                                className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md transition-colors hover:border-sky-200/35 hover:bg-white/[0.11] sm:p-5"
                            >
                                <div
                                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.iconClass}`}
                                >
                                    <Icon className="size-4.5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-white">
                                        {item.type}
                                    </p>
                                    <p className="truncate text-xs font-medium text-sky-200/85">
                                        {item.team}
                                    </p>
                                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-sky-100/75">
                                        {item.summary}
                                    </p>
                                    <span
                                        className={`mt-2.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${item.badgeClass}`}
                                    >
                                        <span className="size-1.5 rounded-full bg-current" />
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Cross-team capability pills */}
            <div className="hidden flex-wrap items-center gap-2.5 sm:flex">
                {PLATFORM_PILLARS.map((pillar) => (
                    <span
                        key={pillar}
                        className="rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-sky-100/85 sm:text-[13px]"
                    >
                        {pillar}
                    </span>
                ))}
            </div>
        </section>
    );
}
