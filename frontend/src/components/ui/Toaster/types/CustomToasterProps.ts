import type { ToasterProps } from 'sonner';

import type { Adaptive } from '@/components/types/Adaptive';

import type { ToasterPosition } from './ToasterPosition';
import type { ToasterVariant } from './ToasterVariant';

export type CustomToasterProps = ToasterProps & {
    closeButton?: boolean;
    richColors?: boolean;
    variant?: ToasterVariant;
    position?: Adaptive<ToasterPosition>;
    testId?: string;
    className?: string;
};
