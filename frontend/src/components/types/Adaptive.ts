import type { Responsive } from './Responsive';

export type Adaptive<T> = T | Responsive<T>;
