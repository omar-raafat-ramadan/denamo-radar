import { requestFormDefaultValues } from '../constants/requestFormDefaultValues';
import type { RequestDetails } from '../types/RequestDetails';
import type { RequestFormValues } from '../types/RequestFormValues';

export function toRequestFormValues(request: RequestDetails): RequestFormValues {
    const { defect, enhancement } = request;

    return {
        ...requestFormDefaultValues,
        requestType: request.type,
        gearModule: request.gearModule,
        otherModule: request.otherModule ?? '',
        title: request.title,
        businessImpact: request.businessImpact,
        relatedRecordId: request.relatedRecordId ?? '',
        ...(defect ?? {}),
        ...(enhancement
            ? {
                  ...enhancement,
                  preferredDeliveryDate: enhancement.preferredDeliveryDate ? new Date(enhancement.preferredDeliveryDate) : null,
              }
            : {}),
    };
}
