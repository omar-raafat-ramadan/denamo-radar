import type { RequestPerson, RequestStatus } from './Request';

export type RequestUpserted = {
    id: string;
    trackingId: string;
    title: string;
    status: RequestStatus;
    currentOwner: RequestPerson & { role: string };
};
