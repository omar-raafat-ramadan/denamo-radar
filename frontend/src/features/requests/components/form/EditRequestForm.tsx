'use client';

import type { JSX } from 'react';

import { FileQuestion, Lock } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import Callout from '@/components/ui/Callout';
import StateView from '@/components/ui/StateView';

import { getEditRestriction } from '../../functions/requestPermissions';
import useFetchRequestDetails from '../../hooks/useFetchRequestDetails';
import useUpdateRequest from '../../hooks/useUpdateRequest';
import { requestsRoutes } from '../../routes/requestsRoutes';
import type { RequestDetails } from '../../types/RequestDetails';
import { RequestStatusBadge } from '../RequestBadges';
import RequestDetailsSkeleton from '../details/RequestDetailsSkeleton';

import RequestForm from './RequestForm';

function EditRequestFormContent({ request }: { request: RequestDetails }): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { form, isDraft, submit, saveDraft, cancel, isPending, isSubmitting, isSavingDraft } = useUpdateRequest({ request });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <RequestForm
            form={form}
            title={isDraft ? 'Continue draft' : 'Edit request'}
            description={
                isDraft
                    ? 'Finish your draft and submit it when you’re ready. It isn’t visible to approvers yet.'
                    : 'Correct information or add evidence before your HOD reviews this request.'
            }
            backLink={{ href: requestsRoutes.pages.details(request.id), label: `Back to ${request.trackingId}` }}
            submitLabel={isDraft ? 'Submit request' : 'Save changes'}
            onSubmit={submit}
            onCancel={cancel}
            onSaveDraft={isDraft ? saveDraft : undefined}
            isPending={isPending}
            isSubmitting={isSubmitting}
            isSavingDraft={isSavingDraft}
            isTypeLocked
            existingAttachments={request.attachments}
            people={{ requester: request.requester, department: request.department, approvingHod: request.approvingHod }}
            headerSlot={
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-mono">{request.trackingId}</span>
                    <RequestStatusBadge status={request.status} />
                    {!isDraft && (
                        <Callout tone="amber" className="w-full">
                            Editing is available until your HOD reviews this request.
                        </Callout>
                    )}
                </div>
            }
        />
    );
}

export default function EditRequestForm({ id }: { id: string }): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { request, isNotFound, showLoader } = useFetchRequestDetails({ id });
    const restriction = request ? getEditRestriction(request) : null;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (showLoader) return <RequestDetailsSkeleton />;

    if (isNotFound || !request) {
        return (
            <StateView
                icon={<FileQuestion />}
                title="Request not found"
                description="It may have been removed, or the link is incorrect."
                action={
                    <Link href={requestsRoutes.pages.list()} className={buttonVariants({ variant: 'outline' })}>
                        Back to My Requests
                    </Link>
                }
                className="min-h-[60vh]"
            />
        );
    }

    if (restriction) {
        return (
            <StateView
                icon={<Lock />}
                title="This request can’t be edited"
                description={restriction}
                action={
                    <Link href={requestsRoutes.pages.details(request.id)} className={buttonVariants()}>
                        View request
                    </Link>
                }
                className="min-h-[60vh]"
            />
        );
    }

    return <EditRequestFormContent key={request.updatedAt} request={request} />;
}
