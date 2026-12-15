export type ReasonType = 'hod_rejection' | 'feature_decline' | 'defect_decline';

export type Reason = {
    id: string;
    label: string;
    type: ReasonType;
    /** Inactive reasons stay on past decisions but are no longer offered in decision forms. */
    isActive: boolean;
    updatedAt: string;
};

export type ReasonRequestBody = {
    label: string;
    type: ReasonType;
    isActive: boolean;
};

export type ReasonsResponse = {
    data: Reason[];
};
