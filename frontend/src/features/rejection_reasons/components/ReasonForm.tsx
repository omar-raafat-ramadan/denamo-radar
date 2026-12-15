'use client';

import type { JSX } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2Icon } from 'lucide-react';
import type { Resolver } from 'react-hook-form';
import { useForm, useWatch } from 'react-hook-form';

import FormSwitcher from '@/components/forms/Switcher';
import Form from '@/components/forms/Form';
import Select from '@/components/forms/Select';
import TextInput from '@/components/forms/TextInput';
import { Button } from '@/components/ui/Button';
import { appConfig } from '@/config/appConfig';

import { reasonLabelMaxLength, reasonTypeOptions, reasonTypes } from '../constants/reasonOptions';
import type { ReasonFormValues } from '../functions/buildReasonSchema';
import { buildReasonSchema } from '../functions/buildReasonSchema';
import useSaveReason from '../hooks/useSaveReason';
import type { Reason, ReasonType } from '../types/Reason';

type ReasonFormProps = {
    /** The reason being edited, or null to add a new one. */
    reason: Reason | null;
    /** Type to preselect when adding from a type's section. */
    initialType: ReasonType;
    onCancel: () => void;
    onDone: () => void;
};

const schema = buildReasonSchema();
const typeSelectOptions = reasonTypes.map((type) => ({ id: type, name: reasonTypeOptions[type].label }));

export default function ReasonForm({ reason, initialType, onCancel, onDone }: ReasonFormProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { submit, isPending } = useSaveReason(reason?.id ?? null);
    const form = useForm<ReasonFormValues>({
        resolver: zodResolver(schema) as Resolver<ReasonFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: { label: reason?.label ?? '', type: reason?.type ?? initialType, isActive: reason?.isActive ?? true },
    });
    const type = useWatch({ control: form.control, name: 'type' });
    const isActive = useWatch({ control: form.control, name: 'isActive' });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function onSubmit(values: ReasonFormValues): void {
        submit({ label: values.label.trim(), type: values.type, isActive: values.isActive }, onDone);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Form<ReasonFormValues> form={form} onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
                <Select
                    form={form}
                    name="type"
                    label="Reason type"
                    description={reasonTypeOptions[type].usedWhen}
                    options={typeSelectOptions}
                    idKey="id"
                    labelKey="name"
                    placeholder="Select a type"
                    emptyMessage="No types"
                    isRequired
                />
                <TextInput form={form} name="label" type="text" label="Reason" placeholder="e.g. Duplicate of an existing request" maxLength={reasonLabelMaxLength} isRequired />

                <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/30 px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium">Active</span>
                        <span className="text-xs text-muted-foreground">
                            {isActive ? 'Offered in decision forms.' : 'Hidden from decision forms. Past decisions keep their reason.'}
                        </span>
                    </div>
                    <FormSwitcher form={form} name="isActive" />
                </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
                    Cancel
                </Button>
                <Button type="submit" disabled={isPending} className="sm:min-w-32">
                    {isPending && <Loader2Icon className="size-4 animate-spin" />}
                    {reason ? 'Save changes' : 'Add reason'}
                </Button>
            </div>
        </Form>
    );
}
