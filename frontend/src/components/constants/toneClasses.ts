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

/** Selected state of a choice card colored by its tone: the card, its icon and its check mark. */
export const toneSelectedClasses: Record<Tone, { card: string; icon: string; check: string }> = {
    neutral: {
        card: 'border-foreground/30 bg-linear-to-br from-muted to-background ring-4 ring-foreground/5',
        icon: 'bg-foreground text-background shadow-sm',
        check: 'border-foreground bg-foreground text-background',
    },
    amber: {
        card: 'border-amber-400 bg-linear-to-br from-amber-50 to-background ring-4 ring-amber-500/10 dark:from-amber-500/10',
        icon: 'bg-amber-500 text-white shadow-sm shadow-amber-500/30',
        check: 'border-amber-500 bg-amber-500 text-white',
    },
    blue: {
        card: 'border-blue-400 bg-linear-to-br from-blue-50 to-background ring-4 ring-blue-500/10 dark:from-blue-500/10',
        icon: 'bg-blue-500 text-white shadow-sm shadow-blue-500/30',
        check: 'border-blue-500 bg-blue-500 text-white',
    },
    violet: {
        card: 'border-violet-400 bg-linear-to-br from-violet-50 to-background ring-4 ring-violet-500/10 dark:from-violet-500/10',
        icon: 'bg-violet-500 text-white shadow-sm shadow-violet-500/30',
        check: 'border-violet-500 bg-violet-500 text-white',
    },
    sky: {
        card: 'border-sky-400 bg-linear-to-br from-sky-50 to-background ring-4 ring-sky-500/10 dark:from-sky-500/10',
        icon: 'bg-sky-500 text-white shadow-sm shadow-sky-500/30',
        check: 'border-sky-500 bg-sky-500 text-white',
    },
    green: {
        card: 'border-emerald-400 bg-linear-to-br from-emerald-50 to-background ring-4 ring-emerald-500/10 dark:from-emerald-500/10',
        icon: 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30',
        check: 'border-emerald-500 bg-emerald-500 text-white',
    },
    red: {
        card: 'border-rose-400 bg-linear-to-br from-rose-50 to-background ring-4 ring-rose-500/10 dark:from-rose-500/10',
        icon: 'bg-rose-500 text-white shadow-sm shadow-rose-500/30',
        check: 'border-rose-500 bg-rose-500 text-white',
    },
    orange: {
        card: 'border-orange-400 bg-linear-to-br from-orange-50 to-background ring-4 ring-orange-500/10 dark:from-orange-500/10',
        icon: 'bg-orange-500 text-white shadow-sm shadow-orange-500/30',
        check: 'border-orange-500 bg-orange-500 text-white',
    },
};
