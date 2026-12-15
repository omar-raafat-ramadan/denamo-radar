import type { RequestFormValues } from './RequestFormValues';

export type UpdateRequestRequestBody = Partial<RequestFormValues> & {
    isDraft: boolean;
};

export type CreateRequestRequestBody = UpdateRequestRequestBody & {
    requesterId: string;
};
