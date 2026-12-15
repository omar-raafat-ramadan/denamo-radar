'use client';

import type { JSX } from 'react';

/**
 * Calm, enterprise-grade abstract blue-and-white background for Denamo Radar auth screens.
 * Combines layered soft navy/royal/sky gradients, overlapping translucent curved forms,
 * gentle ambient lighting, and subtle workflow-inspired connection paths and nodes.
 */
type AuthWorkflowBackgroundProps = {
    showEdgeMotifs?: boolean;
};

export default function AuthWorkflowBackground({
    showEdgeMotifs = true,
}: AuthWorkflowBackgroundProps): JSX.Element {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden select-none bg-[#081b44]"
        >
            {/* Layered calm blue-to-mist atmospheric base (dominant blue, balanced & eye-comfortable) */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'radial-gradient(120% 90% at 12% 8%, #1648a8 0%, #0d2f73 36%, #081d4a 72%, #051333 100%)',
                }}
            />
            <div
                className="absolute inset-0 opacity-80"
                style={{
                    background:
                        'radial-gradient(85% 75% at 88% 92%, rgba(186, 230, 253, 0.34) 0%, rgba(56, 189, 248, 0.16) 38%, transparent 72%)',
                }}
            />

            {/* Soft slowly-moving ambient light reflections */}
            <div
                className="auth-ambient-breathe absolute -top-[14%] -left-[8%] h-[58vh] w-[58vw] rounded-full blur-3xl"
                style={{
                    background:
                        'radial-gradient(ellipse at center, rgba(96, 165, 250, 0.28) 0%, rgba(37, 99, 235, 0.14) 48%, transparent 74%)',
                }}
            />
            <div
                className="auth-ambient-breathe absolute -right-[10%] top-[18%] h-[54vh] w-[52vw] rounded-full blur-3xl"
                style={{
                    animationDelay: '-6s',
                    background:
                        'radial-gradient(ellipse at center, rgba(103, 232, 249, 0.22) 0%, rgba(14, 165, 233, 0.1) 50%, transparent 76%)',
                }}
            />
            <div
                className="absolute top-1/2 left-1/2 h-[520px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{
                    background:
                        'radial-gradient(ellipse at center, rgba(191, 219, 254, 0.22) 0%, rgba(59, 130, 246, 0.1) 54%, transparent 76%)',
                }}
            />

            {/* Soft, large overlapping translucent curved abstract shapes */}
            <div className="auth-plane-drift absolute -top-[18%] -left-[12%] h-[78vh] w-[72vw] opacity-70">
                <svg viewBox="0 0 900 700" fill="none" className="h-full w-full">
                    <defs>
                        <linearGradient id="authAbstractShapeA" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.22" />
                            <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.14" />
                            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.02" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M-40 160 C 180 20, 480 40, 680 210 C 830 338, 860 540, 690 640 C 520 740, 210 680, 60 520 C -60 392, -120 210, -40 160 Z"
                        fill="url(#authAbstractShapeA)"
                    />
                </svg>
            </div>

            <div className="auth-plane-drift-alt absolute -right-[14%] -bottom-[20%] h-[82vh] w-[76vw] opacity-75">
                <svg viewBox="0 0 960 720" fill="none" className="h-full w-full">
                    <defs>
                        <linearGradient id="authAbstractShapeB" x1="100%" y1="100%" x2="0%" y2="0%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                            <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.03" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M210 560 C 80 430, 140 210, 340 130 C 540 50, 810 110, 910 280 C 1010 450, 930 650, 720 695 C 510 740, 320 670, 210 560 Z"
                        fill="url(#authAbstractShapeB)"
                    />
                </svg>
            </div>

            {/* Subtle smooth curved veil sweeping across lower edge (soft white-to-sky lift) */}
            <svg
                viewBox="0 0 1440 420"
                preserveAspectRatio="none"
                className="absolute inset-x-0 bottom-0 h-[36vh] min-h-[220px] w-full"
            >
                <defs>
                    <linearGradient id="authLowerVeilBack" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.14" />
                        <stop offset="55%" stopColor="#93c5fd" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.24" />
                    </linearGradient>
                    <linearGradient id="authLowerVeilFront" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.14" />
                        <stop offset="50%" stopColor="#f0f9ff" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.42" />
                    </linearGradient>
                </defs>
                <path
                    d="M0,250 C340,150 680,310 1040,210 C1220,160 1350,175 1440,195 L1440,420 L0,420 Z"
                    fill="url(#authLowerVeilBack)"
                />
                <path
                    d="M0,335 C380,270 760,365 1120,265 C1270,224 1370,225 1440,238 L1440,420 L0,420 Z"
                    fill="url(#authLowerVeilFront)"
                />
            </svg>

            {/* Very subtle enterprise workflow connection lines & glowing milestone nodes */}
            <svg
                viewBox="0 0 1440 900"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                className="absolute inset-0 h-full w-full opacity-90"
            >
                <defs>
                    <linearGradient id="authWorkflowStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.06" />
                        <stop offset="35%" stopColor="#bae6fd" stopOpacity="0.24" />
                        <stop offset="65%" stopColor="#7dd3fc" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
                    </linearGradient>
                    <linearGradient id="authPulseStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                        <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="authNodeGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                        <stop offset="45%" stopColor="#7dd3fc" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Subtle curved workflow paths (request -> review -> approval progression) */}
                <path
                    d="M-40 250 C 170 250, 220 190, 390 190 C 560 190, 620 270, 790 270 C 980 270, 1080 180, 1480 180"
                    stroke="url(#authWorkflowStroke)"
                    strokeWidth="1.25"
                />
                <path
                    d="M-40 250 C 170 250, 220 190, 390 190 C 560 190, 620 270, 790 270 C 980 270, 1080 180, 1480 180"
                    stroke="url(#authPulseStroke)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeDasharray="110 1146"
                    className="auth-packet-bridge"
                />

                <path
                    d="M-20 660 C 190 660, 260 570, 440 570 C 610 570, 690 635, 890 635 C 1090 635, 1180 545, 1460 545"
                    stroke="url(#authWorkflowStroke)"
                    strokeWidth="1.25"
                />
                <path
                    d="M-20 660 C 190 660, 260 570, 440 570 C 610 570, 690 635, 890 635 C 1090 635, 1180 545, 1460 545"
                    stroke="url(#authPulseStroke)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeDasharray="96 672"
                    className="auth-packet-b"
                />

                {/* Secondary subtle diagonal branch */}
                <path
                    d="M170 220 C 260 330, 280 460, 440 570"
                    stroke="url(#authWorkflowStroke)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                />
                <path
                    d="M1010 228 C 1080 340, 1110 470, 1235 566"
                    stroke="url(#authWorkflowStroke)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                />

                {/* Glowing workflow stage nodes */}
                {[
                    { cx: 170, cy: 220, r: 16, core: 3.5, delay: '0s' },
                    { cx: 390, cy: 190, r: 14, core: 3, delay: '-1.8s' },
                    { cx: 1010, cy: 228, r: 16, core: 3.5, delay: '-3.2s' },
                    { cx: 1245, cy: 185, r: 14, core: 3, delay: '-4.6s' },
                    { cx: 225, cy: 618, r: 15, core: 3, delay: '-2.4s' },
                    { cx: 440, cy: 570, r: 14, core: 3, delay: '-5.1s' },
                    { cx: 1085, cy: 600, r: 16, core: 3.5, delay: '-1.1s' },
                    { cx: 1235, cy: 566, r: 15, core: 3, delay: '-3.9s' },
                ].map((node, index) => (
                    <g
                        key={index}
                        className="auth-node-pulse"
                        style={{ animationDelay: node.delay }}
                    >
                        <circle cx={node.cx} cy={node.cy} r={node.r} fill="url(#authNodeGlow)" />
                        <circle
                            cx={node.cx}
                            cy={node.cy}
                            r={node.core + 2.5}
                            stroke="#bae6fd"
                            strokeOpacity="0.45"
                            strokeWidth="1"
                        />
                        <circle cx={node.cx} cy={node.cy} r={node.core} fill="#f0f9ff" fillOpacity="0.92" />
                    </g>
                ))}
            </svg>

            {/* Ultra-subtle abstract workflow progress motifs (desktop edges only, zero fake data) */}
            {showEdgeMotifs ? (
                <>
                    <div className="auth-glass-float pointer-events-none absolute top-[21%] left-[7%] hidden flex-col gap-2.5 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 backdrop-blur-md lg:flex">
                        <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-sky-300/90 shadow-[0_0_8px_rgba(125,211,252,0.85)]" />
                            <span className="h-1.5 w-16 rounded-full bg-white/30" />
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-8 rounded-full bg-sky-300/75" />
                            <span className="h-1.5 w-6 rounded-full bg-white/25" />
                            <span className="h-1.5 w-4 rounded-full bg-white/15" />
                        </div>
                    </div>

                    <div className="auth-glass-float-alt pointer-events-none absolute right-[7%] bottom-[22%] hidden flex-col gap-2.5 rounded-2xl border border-white/20 bg-white/[0.08] px-4 py-3.5 backdrop-blur-md lg:flex">
                        <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-cyan-200/90 shadow-[0_0_8px_rgba(165,243,252,0.85)]" />
                            <span className="h-1.5 w-12 rounded-full bg-white/35" />
                            <span className="h-1.5 w-5 rounded-full bg-sky-200/50" />
                        </div>
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/15">
                            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-sky-300/80 to-white/85" />
                        </div>
                    </div>
                </>
            ) : null}

            {/* Subtle top glass sheen hairline */}
            <div
                className="absolute inset-x-0 top-0 h-px opacity-30"
                style={{
                    background:
                        'linear-gradient(90deg, transparent 0%, rgba(186, 230, 253, 0.85) 50%, transparent 100%)',
                }}
            />
        </div>
    );
}
