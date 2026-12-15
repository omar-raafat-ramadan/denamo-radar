'use client';

import type { JSX, ReactNode } from 'react';
import { useState } from 'react';

import { ArrowLeft, Lightbulb, Loader2Icon, MousePointerClick } from 'lucide-react';
import Link from 'next/link';
import type { UseFormReturn } from 'react-hook-form';
import { useWatch } from 'react-hook-form';
import { toast } from 'sonner';

import Form from '@/components/forms/Form';
import RadioCards from '@/components/forms/RadioCards';
import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useLocale } from '@/i18n/LocaleProvider';

import { requestTypeOptions } from '../../constants/requestOptions';
import type { RequestType } from '../../types/Request';
import type { RequestAttachment } from '../../types/RequestDetails';
import type { RequestFormValues } from '../../types/RequestFormValues';

import DefectFields from './DefectFields';
import EnhancementFields from './EnhancementFields';
import GeneralInformationFields from './GeneralInformationFields';
import RequestRoutingCard from './RequestRoutingCard';

const tips = [
    'One issue or idea per request makes it faster to route and resolve.',
    'Screenshots and screen recordings cut investigation time significantly.',
    'Mention record IDs (SO, PO, SKU) so the team can look at real data.',
];

export type RequestFormProps = {
    form: UseFormReturn<RequestFormValues>;
    requestId?: string;
    title: string;
    description: string;
    backLink: { href: string; label: string };
    submitLabel: string;
    onSubmit: () => void;
    onCancel: () => void;
    onSaveDraft?: () => void;
    isPending: boolean;
    isSubmitting: boolean;
    isSavingDraft: boolean;
    isTypeLocked?: boolean;
    existingAttachments?: RequestAttachment[];
    requesterName: string;
    departmentName: string;
    approvingHodName: string;
    headerSlot?: ReactNode;
};

export default function RequestForm({
    form,
    requestId,
    title,
    description,
    backLink,
    submitLabel,
    onSubmit,
    onCancel,
    onSaveDraft,
    isPending,
    isSubmitting,
    isSavingDraft,
    isTypeLocked = false,
    existingAttachments = [],
    requesterName,
    departmentName,
    approvingHodName,
    headerSlot,
}: RequestFormProps): JSX.Element {
    const { t } = useLocale();
    const [isDiscardDialogOpen, setIsDiscardDialogOpen] = useState(false);
    const [requestType, businessImpact] = useWatch({ control: form.control, name: ['requestType', 'businessImpact'] });

    const typeCards = (Object.keys(requestTypeOptions) as RequestType[]).map((value) => {
        const { icon, tone } = requestTypeOptions[value];
        return {
            value,
            label: t.types[value].formLabel,
            description: t.types[value].description,
            icon,
            tone,
        };
    });

    function handleCancel(): void {
        if (form.formState.isDirty) setIsDiscardDialogOpen(true);
        else onCancel();
    }

    return (
        <div className="flex w-full min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-3">
                <Link
                    href={backLink.href}
                    className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-4" /> {backLink.label}
                </Link>
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                    <p className="text-sm text-pretty text-muted-foreground">{description}</p>
                </div>
                {headerSlot}
            </header>

            <Form<RequestFormValues>
                form={form}
                onSubmit={onSubmit}
                onInvalid={(errors) =>
                    toast.error('Please complete the highlighted fields', {
                        description: `${Object.keys(errors).length} field${Object.keys(errors).length === 1 ? ' needs' : 's need'} your attention.`,
                    })
                }
                className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]"
            >
                <div className="flex min-w-0 flex-col gap-6">
                    <GeneralInformationFields
                        form={form}
                        requesterName={requesterName}
                        departmentName={departmentName}
                        approvingHodName={approvingHodName}
                    />

                    <section className="min-w-0 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
                        <RadioCards
                            form={form}
                            name="requestType"
                            label={t.form.requestTypeLabel}
                            options={typeCards}
                            description={isTypeLocked ? t.form.requestTypeLocked : undefined}
                            selectedStyle="tone"
                            disabled={isTypeLocked}
                            isRequired
                        />
                    </section>

                    {requestType === 'DEFECT' && (
                        <DefectFields form={form} requestId={requestId} existingAttachments={existingAttachments} />
                    )}
                    {requestType === 'FEATURE' && (
                        <EnhancementFields form={form} requestId={requestId} existingAttachments={existingAttachments} />
                    )}
                    {!requestType && (
                        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed px-6 py-10 text-center text-muted-foreground">
                            <MousePointerClick className="size-6" />
                            <p className="text-sm">{t.form.chooseTypeHint}</p>
                        </div>
                    )}
                </div>

                <aside className="flex flex-col gap-4 xl:sticky xl:top-6 xl:self-start">
                    <RequestRoutingCard
                        requestType={requestType}
                        businessImpact={businessImpact}
                        requesterName={requesterName}
                        approvingHodName={approvingHodName}
                    />
                    <section className="rounded-xl border bg-card p-5 shadow-xs">
                        <div className="flex items-center gap-2">
                            <Lightbulb className="size-4 text-amber-500" />
                            <h2 className="text-sm font-bold">{t.form.tipsTitle}</h2>
                        </div>
                        <ul className="mt-3 flex list-disc flex-col gap-2 ps-5 text-sm text-muted-foreground marker:text-border">
                            {tips.map((tip) => (
                                <li key={tip} className="text-pretty">
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </section>
                </aside>

                <div className="sticky bottom-0 z-20 -mx-4 flex flex-col-reverse gap-2 border-t bg-background/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:flex-row sm:items-center sm:justify-end sm:px-6 lg:-mx-8 lg:px-8 xl:col-span-2">
                    <Button type="button" variant="ghost" onClick={handleCancel} disabled={isPending} className="sm:me-auto">
                        {t.common.cancel}
                    </Button>
                    {onSaveDraft && (
                        <Button type="button" variant="outline" onClick={onSaveDraft} disabled={isPending}>
                            {isSavingDraft && <Loader2Icon className="size-4 animate-spin" />} {t.common.saveDraft}
                        </Button>
                    )}
                    <Button type="submit" disabled={isPending} className="sm:min-w-36">
                        {isSubmitting && <Loader2Icon className="size-4 animate-spin" />} {submitLabel}
                    </Button>
                </div>
            </Form>

            <Dialog open={isDiscardDialogOpen} onOpenChange={setIsDiscardDialogOpen}>
                <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Discard your changes?</DialogTitle>
                        <DialogDescription>
                            You have unsaved changes.
                            {onSaveDraft ? ' Save a draft to keep them, or discard to leave this page.' : ' Leaving now will discard them.'}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex-col gap-2 sm:flex-row">
                        <Button variant="outline" onClick={() => setIsDiscardDialogOpen(false)}>
                            Keep editing
                        </Button>
                        <Button variant="destructive" onClick={onCancel}>
                            Discard
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
