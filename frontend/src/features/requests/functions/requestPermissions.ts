import { currentUser } from '../constants/mockRequests';
import { editableStatuses, requestStatusOptions } from '../constants/requestOptions';
import type { Request } from '../types/Request';
import type { RequestDetails } from '../types/RequestDetails';

/** Returns why the current user can't edit the request, or `null` when editing is allowed. */
export function getEditRestriction(request: Pick<Request, 'requester' | 'status'>): string | null {
    if (request.requester.id !== currentUser.id) return 'Only the requester can edit this request.';
    if (request.status === 'pending_tech_review') {
        return 'Expedited critical defects skip HOD approval, so their editing cutoff is still pending business clarification. Contact the Technology team to add information.';
    }
    if (!editableStatuses.includes(request.status)) {
        return `Requests can only be edited before HOD approval. This one is ${requestStatusOptions[request.status].label.toLowerCase()}.`;
    }
    return null;
}

export function canEditRequest(request: Pick<Request, 'requester' | 'status'>): boolean {
    return getEditRestriction(request) === null;
}

export function canDecideRequest(request: Pick<RequestDetails, 'department' | 'status'>): boolean {
    return currentUser.isHod && currentUser.assignedDepartments.includes(request.department) && request.status === 'pending_hod_approval';
}
