import { mockReasons } from '../constants/mockReasons';
import type { Reason, ReasonType } from '../types/Reason';

// In-memory reasons until the API exists. Resets on reload.
const reasons: Reason[] = mockReasons.map((reason) => ({ ...reason }));

export function getMockReasons(): Reason[] {
    return reasons.map((reason) => ({ ...reason }));
}

export function upsertMockReason(reason: Reason): void {
    const index = reasons.findIndex((item) => item.id === reason.id);
    if (index >= 0) reasons[index] = { ...reason };
    else reasons.push({ ...reason });
}

export function nextMockReasonId(): string {
    return `reason-${Date.now().toString(36)}`;
}

/**
 * Reasons as `{ id, label }` options for a decision form. Inactive reasons are left out unless `includeInactive` is set,
 * which is what you want when looking up the label of a reason that was chosen in the past.
 */
export function getReasonOptions(type: ReasonType, { includeInactive = false }: { includeInactive?: boolean } = {}): { id: string; label: string }[] {
    return reasons
        .filter((reason) => reason.type === type && (includeInactive || reason.isActive))
        .map(({ id, label }) => ({ id, label }));
}
