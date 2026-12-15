import dayjs from 'dayjs';

import { currentUser, mockRequests } from '../constants/mockRequests';
import { requestStatusOptions } from '../constants/requestOptions';
import type { Request } from '../types/Request';
import type { RequestsResponse, RequestsSummary } from '../types/RequestsResponse';

type ApiParams = Record<string, unknown>;

function param(params: ApiParams, key: string): string | null {
    const value = params[key];
    return value == null || value === '' ? null : String(value);
}

function matches(request: Request, params: ApiParams): boolean {
    const search = param(params, 'search')?.toLowerCase();
    if (search && !`${request.trackingId} ${request.title}`.toLowerCase().includes(search)) return false;

    const equalityFilters: [string, string][] = [
        ['type', request.type],
        ['status', request.status],
        ['gear_module', request.gearModule],
        ['business_impact', request.businessImpact],
    ];
    if (equalityFilters.some(([key, value]) => param(params, key) && param(params, key) !== value)) return false;

    const statusGroup = param(params, 'status_group');
    if (statusGroup && requestStatusOptions[request.status].group !== statusGroup) return false;

    const createdFrom = param(params, 'created_from');
    const createdTo = param(params, 'created_to');
    const createdAt = dayjs(request.createdAt);
    if (createdFrom && createdAt.isBefore(dayjs(createdFrom).startOf('day'))) return false;
    if (createdTo && createdAt.isAfter(dayjs(createdTo).endOf('day'))) return false;

    return true;
}

function summarize(requests: Request[]): RequestsSummary {
    return requests.reduce<RequestsSummary>(
        (summary, request) => {
            const group = requestStatusOptions[request.status].group;
            summary.all += 1;
            if (group) summary[group] += 1;
            return summary;
        },
        { all: 0, pending: 0, in_progress: 0, closed: 0 }
    );
}

/** Simulates `GET /requests` against dummy data until the backend endpoint exists. */
export function buildMockRequestsResponse(params: ApiParams): RequestsResponse {
    const page = Math.max(1, Number(param(params, 'page') ?? 1));
    const perPage = Math.max(1, Number(param(params, 'per_page') ?? 10));
    const orderBy = param(params, 'order_by') === 'asc' ? 1 : -1;

    const scoped = param(params, 'scope') === 'team' ? mockRequests : mockRequests.filter((request) => request.requester.id === currentUser.id);
    const filtered = scoped
        .filter((request) => matches(request, params))
        .sort((a, b) => orderBy * (dayjs(a.updatedAt).valueOf() - dayjs(b.updatedAt).valueOf()));

    const total = filtered.length;
    const lastPage = Math.max(1, Math.ceil(total / perPage));
    const currentPage = Math.min(page, lastPage);

    return {
        data: filtered.slice((currentPage - 1) * perPage, currentPage * perPage),
        summary: summarize(scoped),
        meta: {
            total,
            per_page: perPage,
            current_page: currentPage,
            first_page: 1,
            last_page: lastPage,
            next_page: currentPage < lastPage ? currentPage + 1 : null,
            prev_page: currentPage > 1 ? currentPage - 1 : null,
            from: total === 0 ? null : (currentPage - 1) * perPage + 1,
            to: total === 0 ? null : Math.min(currentPage * perPage, total),
        },
    };
}
