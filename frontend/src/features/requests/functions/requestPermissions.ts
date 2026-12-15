import type { User } from '@/modules/auth/types/user';

import { editableStatuses, requestStatusOptions } from '../constants/requestOptions';
import type { Request } from '../types/Request';

export function isExpeditedCriticalDefect(request: Pick<Request, 'type' | 'businessImpact' | 'hodApprovedAt' | 'status'>): boolean {
    return (
        request.type === 'DEFECT' &&
        request.businessImpact === 'CRITICAL' &&
        request.hodApprovedAt === null &&
        request.status !== 'DRAFT'
    );
}

/** Returns why the current user can't edit the request, or `null` when editing is allowed. */
export function getEditRestriction(
    request: Pick<Request, 'requester' | 'status' | 'hodApprovedAt'>,
    currentUser: User | null
): string | null {
    if (!currentUser || request.requester.id !== currentUser.id) {
        return 'Only the requester can edit this request.';
    }
    if (!editableStatuses.includes(request.status) || request.hodApprovedAt !== null) {
        return `Requests can only be edited before HOD approval. This one is ${requestStatusOptions[request.status].label.toLowerCase()}.`;
    }
    return null;
}

export function canEditRequest(
    request: Pick<Request, 'requester' | 'status' | 'hodApprovedAt'>,
    currentUser: User | null
): boolean {
    return getEditRestriction(request, currentUser) === null;
}
