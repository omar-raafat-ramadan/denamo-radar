'use client';

import type { JSX } from 'react';

import useCreateRequest from '../../hooks/useCreateRequest';
import { requestsRoutes } from '../../routes/requestsRoutes';

import RequestForm from './RequestForm';
import RequestSubmittedConfirmation from './RequestSubmittedConfirmation';

export default function NewRequestForm(): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { form, submit, saveDraft, cancel, startNewRequest, submittedRequest, isPending, isSubmitting, isSavingDraft } = useCreateRequest();

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (submittedRequest) {
        return (
            <div className="flex w-full min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
                <RequestSubmittedConfirmation request={submittedRequest} onStartNewRequest={startNewRequest} />
            </div>
        );
    }

    return (
        <RequestForm
            form={form}
            title="New Request"
            description="Tell us about the issue or improvement you'd like to request."
            backLink={{ href: requestsRoutes.pages.list(), label: 'Back to My Requests' }}
            submitLabel="Submit request"
            onSubmit={submit}
            onCancel={cancel}
            onSaveDraft={saveDraft}
            isPending={isPending}
            isSubmitting={isSubmitting}
            isSavingDraft={isSavingDraft}
        />
    );
}
