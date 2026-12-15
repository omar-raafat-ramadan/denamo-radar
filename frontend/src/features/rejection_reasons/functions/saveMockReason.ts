import { mockLatencyMs } from '@/core/mock/mockLatencyMs';

import { reasonLabelMaxLength, reasonLabelMinLength, reasonTypeOptions, reasonTypes } from '../constants/reasonOptions';
import type { Reason, ReasonRequestBody } from '../types/Reason';

import { getMockReasons, nextMockReasonId, upsertMockReason } from './mockReasonStore';

/** Creates a reason when `id` is null, otherwise updates it. Mirrors the API's validation. */
export async function saveMockReason(id: string | null, { payload }: { payload: ReasonRequestBody }): Promise<Reason> {
    await new Promise((resolve) => setTimeout(resolve, mockLatencyMs));

    const label = payload.label.trim();
    if (label.length < reasonLabelMinLength || label.length > reasonLabelMaxLength) {
        throw new Error(`The label must be ${reasonLabelMinLength}–${reasonLabelMaxLength} characters.`);
    }
    if (!reasonTypes.includes(payload.type)) throw new Error('Choose a valid reason type.');

    const all = getMockReasons();
    const existing = id ? all.find((reason) => reason.id === id) : undefined;
    if (id && !existing) throw new Error('Reason not found.');

    const isTaken = all.some((reason) => reason.id !== id && reason.type === payload.type && reason.label.toLowerCase() === label.toLowerCase());
    if (isTaken) throw new Error(`“${label}” already exists for ${reasonTypeOptions[payload.type].label.toLowerCase()}.`);

    // Decision forms need something to pick, so each type keeps at least one active reason.
    const otherActive = all.some((reason) => reason.id !== id && reason.type === payload.type && reason.isActive);
    if (!payload.isActive && !otherActive) {
        throw new Error(`Keep at least one active ${reasonTypeOptions[payload.type].label.toLowerCase()} reason so the decision form has options.`);
    }

    // Moving an active reason to another type must not empty the type it leaves.
    if (existing && existing.isActive && existing.type !== payload.type) {
        const stillActiveInOldType = all.some((reason) => reason.id !== id && reason.type === existing.type && reason.isActive);
        if (!stillActiveInOldType) throw new Error(`Keep at least one active ${reasonTypeOptions[existing.type].label.toLowerCase()} reason so the decision form has options.`);
    }

    const reason: Reason = { id: existing?.id ?? nextMockReasonId(), label, type: payload.type, isActive: payload.isActive, updatedAt: new Date().toISOString() };
    upsertMockReason(reason);
    return reason;
}
