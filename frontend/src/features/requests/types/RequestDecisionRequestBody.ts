export type RequestDecisionRequestBody = {
    decision: 'approved' | 'rejected';
    /** Required when rejecting. */
    reasonId?: string;
    comment?: string;
};
