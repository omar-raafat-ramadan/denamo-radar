import type { Reason } from '../types/Reason';

const seededAt = '2026-11-01T08:00:00Z';

export const mockReasons: Reason[] = [
    { id: 'hod_not_priority', label: 'Not a priority this quarter', type: 'hod_rejection', isActive: true, updatedAt: seededAt },
    { id: 'hod_duplicate', label: 'Duplicate of an existing request', type: 'hod_rejection', isActive: true, updatedAt: seededAt },
    { id: 'hod_out_of_scope', label: 'Out of scope for Gear', type: 'hod_rejection', isActive: true, updatedAt: seededAt },
    { id: 'hod_needs_information', label: 'Needs more information', type: 'hod_rejection', isActive: true, updatedAt: seededAt },
    { id: 'hod_other', label: 'Other (see comments)', type: 'hod_rejection', isActive: true, updatedAt: seededAt },
    { id: 'hod_budget', label: 'No budget available', type: 'hod_rejection', isActive: false, updatedAt: '2026-11-20T12:00:00Z' },

    { id: 'feature_invalid', label: 'Not a valid request', type: 'feature_decline', isActive: true, updatedAt: seededAt },
    { id: 'feature_duplicate', label: 'Duplicate of an existing request', type: 'feature_decline', isActive: true, updatedAt: seededAt },
    { id: 'feature_out_of_scope', label: 'Out of scope for Gear', type: 'feature_decline', isActive: true, updatedAt: seededAt },
    { id: 'feature_insufficient_information', label: 'Not enough information', type: 'feature_decline', isActive: true, updatedAt: seededAt },
    { id: 'feature_other', label: 'Other (see notes)', type: 'feature_decline', isActive: true, updatedAt: seededAt },

    { id: 'defect_not_a_defect', label: 'Working as designed', type: 'defect_decline', isActive: true, updatedAt: seededAt },
    { id: 'defect_cannot_reproduce', label: 'Cannot be reproduced', type: 'defect_decline', isActive: true, updatedAt: seededAt },
    { id: 'defect_duplicate', label: 'Duplicate of another defect', type: 'defect_decline', isActive: true, updatedAt: seededAt },
    { id: 'defect_wont_fix', label: 'Won’t fix', type: 'defect_decline', isActive: true, updatedAt: seededAt },
];
