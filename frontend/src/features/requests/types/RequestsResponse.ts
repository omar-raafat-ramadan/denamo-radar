import type { Meta } from '@/core/http/types/Meta';

import type { Request } from './Request';

export type RequestScope = 'mine' | 'department' | 'all';

export type BackendPaginationMeta = {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
};

export type PaginatedRequestsResponse = {
    items: Request[];
    meta: BackendPaginationMeta;
};

export function toTableMeta(meta: BackendPaginationMeta): Meta {
    const lastPage = Math.max(1, meta.totalPages);
    const from = meta.total === 0 ? null : (meta.page - 1) * meta.limit + 1;
    const to = meta.total === 0 ? null : Math.min(meta.page * meta.limit, meta.total);

    return {
        total: meta.total,
        per_page: meta.limit,
        current_page: meta.page,
        first_page: 1,
        last_page: lastPage,
        next_page: meta.page < lastPage ? meta.page + 1 : null,
        prev_page: meta.page > 1 ? meta.page - 1 : null,
        from,
        to,
    };
}
