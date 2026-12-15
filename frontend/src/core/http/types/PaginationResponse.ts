import type { Meta } from './Meta';

export type PaginationResponse<T> = {
    meta: Meta;
    data: T[];
};
