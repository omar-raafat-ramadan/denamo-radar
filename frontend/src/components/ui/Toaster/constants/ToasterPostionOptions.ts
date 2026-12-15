import type { ToasterPosition } from '../types/ToasterPosition';

export const toasterPositionOptions: ToasterPosition[] = [
    'top-left',
    'top-center',
    'top-right',
    'bottom-left',
    'bottom-center',
    'bottom-right',
] as const;
