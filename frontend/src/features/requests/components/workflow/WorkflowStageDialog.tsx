'use client';

import type { JSX } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import RequestSummaryCard from '@/features/requests/components/RequestSummaryCard';
import useFetchRequestDetails from '@/features/requests/hooks/useFetchRequestDetails';
import type { Request } from '@/features/requests/types/Request';

import type { WorkflowStage } from '../../types/WorkflowStage';

import WorkflowStageForm from './WorkflowStageForm';

type WorkflowStageDialogProps = {
    stage: WorkflowStage;
    request: Request | null;
    onClose: () => void;
};

export default function WorkflowStageDialog({ stage, request, onClose }: WorkflowStageDialogProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { request: details } = useFetchRequestDetails({ id: request?.id ?? '', enabled: request !== null });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Dialog open={request !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl">
                {request && (
                    <>
                        <DialogHeader className="gap-4 border-b px-6 pt-6 pb-5 text-left sm:text-left">
                            <div className="flex flex-col gap-1 pe-8">
                                <DialogTitle>{stage.title}</DialogTitle>
                                <DialogDescription>{stage.description}</DialogDescription>
                            </div>
                            <RequestSummaryCard request={request} />
                        </DialogHeader>

                        {/* key remounts the form (and its defaults) for each request or stage */}
                        <WorkflowStageForm key={`${stage.id}-${request.id}`} stage={stage} request={request} details={details} onCancel={onClose} onDone={onClose} />
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
