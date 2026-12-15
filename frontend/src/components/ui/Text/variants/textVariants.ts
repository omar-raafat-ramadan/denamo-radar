import { cva } from 'class-variance-authority';

export const textVariants = cva('', {
    variants: {
        variant: {
            h1: 'scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance',
            h2: 'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0',
            h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
            h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
            paragraph: 'leading-7 [&:not(:first-child)]:mt-6',
            blackQuote: 'mt-6 border-l-2 pl-6 italic',
            table: 'border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right',
            list: 'my-6 ml-6 list-disc [&>li]:mt-2',
            inlineCode: 'bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold',
            lead: 'text-muted-foreground text-xl',
            large: 'text-lg font-semibold',
            small: 'text-sm leading-none font-medium',
            muted: 'text-muted-foreground text-sm',
        },
    },
});
