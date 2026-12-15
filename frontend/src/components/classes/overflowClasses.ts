import type { Overflow } from '../types/Overflow';

export const overflowClasses: Record<Overflow, string> = {
    visible: 'overflow-visible',
    hidden: 'overflow-hidden',
    scroll: 'overflow-scroll',
    auto: 'overflow-auto',
    clip: 'overflow-clip',
}; 
