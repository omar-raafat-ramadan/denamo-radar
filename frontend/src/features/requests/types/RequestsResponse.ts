import type { PaginationResponse } from '@/core/http/types/PaginationResponse';

import type { Request } from './Request';

export type StatusGroup = 'all' | 'pending' | 'in_progress' | 'closed';

export type RequestScope = 'mine' | 'team';

export type RequestsSummary = Record<StatusGroup, number>;

export type RequestsResponse = PaginationResponse<Request> & {
    summary: RequestsSummary;
};
