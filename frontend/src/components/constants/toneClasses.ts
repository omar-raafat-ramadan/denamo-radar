import type { Tone } from '@/components/types/Tone';

export const toneClasses: Record<Tone, { badge: string; dot: string; icon: string }> = {
    neutral: {
        badge: 'bg-muted text-muted-foreground ring-border',
        dot: 'bg-muted-foreground/60',
        icon: 'bg-muted text-muted-foreground',
    },
    amber: {
        badge: 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-400',
        dot: 'bg-amber-500',
        icon: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    },
    blue: {
        badge: 'bg-blue-500/10 text-blue-600 ring-blue-500/25 dark:text-blue-400',
        dot: 'bg-blue-500',
        icon: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    violet: {
        badge: 'bg-violet-500/10 text-violet-700 ring-violet-500/25 dark:text-violet-400',
        dot: 'bg-violet-500',
        icon: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    },
    sky: {
        badge: 'bg-sky-500/10 text-sky-700 ring-sky-500/25 dark:text-sky-400',
        dot: 'bg-sky-500',
        icon: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    },
    green: {
        badge: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400',
        dot: 'bg-emerald-500',
        icon: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
    red: {
        badge: 'bg-rose-500/10 text-rose-700 ring-rose-500/25 dark:text-rose-400',
        dot: 'bg-rose-500',
        icon: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    },
    orange: {
        badge: 'bg-orange-500/10 text-orange-700 ring-orange-500/25 dark:text-orange-400',
        dot: 'bg-orange-500',
        icon: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    },
};
