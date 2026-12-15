import { currentUser, mockRequests } from '../constants/mockRequests';
import type { Request } from '../types/Request';

/** Requests waiting for the current HOD, limited to the departments they are assigned to. */
export function getMockApprovalQueue(): Request[] {
    if (!currentUser.isHod) return [];
    return mockRequests
        .filter((request) => request.status === 'pending_hod_approval' && currentUser.assignedDepartments.includes(request.department))
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}
