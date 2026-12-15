import type { RequestDetails } from './RequestDetails';

export type RequestMutationResponse = {
    message: string;
    request: RequestDetails;
};

export type RequestUpserted = RequestDetails;
