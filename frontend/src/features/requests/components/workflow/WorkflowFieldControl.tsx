'use client';

import type { JSX } from 'react';

import type { UseFormReturn } from 'react-hook-form';

import Checkbox from '@/components/forms/Checkbox';
import Combobox from '@/components/forms/Combobox';
import DateInput from '@/components/forms/DateInput';
import FileUpload from '@/components/forms/FileUpload';
import NumberInput from '@/components/forms/NumberInput';
import RadioCards from '@/components/forms/RadioCards';
import Select from '@/components/forms/Select';
import TextArea from '@/components/forms/TextArea';
import TextInput from '@/components/forms/TextInput';
import ReadOnlyField from '@/components/ui/ReadOnlyField';
import { supportingMaterialUploadRules } from '@/features/requests/constants/requestFormOptions';

import { isFieldRequired } from '../../functions/validateWorkflowValues';
import type { WorkflowContext, WorkflowField, WorkflowValues } from '../../types/WorkflowStage';

import WorkflowChecklistField from './WorkflowChecklistField';
import WorkflowListField from './WorkflowListField';

/** A value that may depend on the request, e.g. choices that change with the request status. */
function resolveFrom<T>(value: T | ((context: WorkflowContext) => T), context: WorkflowContext): T {
    return typeof value === 'function' ? (value as (context: WorkflowContext) => T)(context) : value;
}

type WorkflowFieldControlProps = {
    field: WorkflowField;
    form: UseFormReturn<WorkflowValues>;
    context: WorkflowContext;
    values: WorkflowValues;
    disabled: boolean;
};

/** Renders one configured field with the matching form component. */
export default function WorkflowFieldControl({ field, form, context, values, disabled }: WorkflowFieldControlProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    const isRequired = isFieldRequired(field, values, context);

    switch (field.kind) {
        case 'radio': {
            const choices = resolveFrom(field.choices, context);
            const hasRichChoices = choices.some((choice) => choice.icon || choice.description);
            return (
                <RadioCards
                    form={form}
                    name={field.name}
                    label={field.label}
                    description={field.description}
                    options={choices}
                    variant={field.variant ?? (hasRichChoices ? 'card' : 'pill')}
                    columns={choices.length === 3 ? 3 : 2}
                    selectedStyle="tone"
                    disabled={disabled}
                    isRequired={isRequired}
                />
            );
        }
        case 'select':
            return (
                <Select
                    form={form}
                    name={field.name}
                    label={field.label}
                    description={field.description}
                    options={resolveFrom(field.options, context)}
                    idKey="id"
                    labelKey="label"
                    placeholder={field.placeholder}
                    emptyMessage="No options available"
                    disabled={disabled}
                    isRequired={isRequired}
                />
            );
        case 'combobox':
            return (
                <Combobox
                    form={form}
                    name={field.name}
                    label={field.label}
                    options={resolveFrom(field.options, context)}
                    idKey="id"
                    labelKey="label"
                    placeholder={field.placeholder}
                    emptyMessage={field.emptyMessage}
                    disabled={disabled}
                    isRequired={isRequired}
                    modal
                />
            );
        case 'textarea':
            return (
                <TextArea
                    form={form}
                    name={field.name}
                    label={field.label}
                    description={field.description}
                    rows={field.rows ?? 3}
                    placeholder={field.placeholder}
                    disabled={disabled}
                    isRequired={isRequired}
                />
            );
        case 'text':
            return (
                <TextInput
                    form={form}
                    name={field.name}
                    label={field.label}
                    description={field.description}
                    type={field.inputType ?? 'text'}
                    placeholder={field.placeholder ?? ''}
                    disabled={disabled}
                    isRequired={isRequired}
                />
            );
        case 'number':
            return (
                <NumberInput
                    form={form}
                    name={field.name}
                    label={field.label}
                    placeholder={field.placeholder}
                    min={field.min}
                    suffixText={field.suffixText}
                    allowDecimals
                    disabled={disabled}
                    isRequired={isRequired}
                />
            );
        case 'date':
            return (
                <DateInput
                    form={form}
                    name={field.name}
                    label={field.label}
                    placeholder={field.placeholder}
                    showTime={field.showTime}
                    disabled={disabled}
                    isRequired={isRequired}
                />
            );
        case 'checkbox':
            return <Checkbox form={form} name={field.name} label={field.checkboxLabel} description={field.description} isDisabled={disabled} />;
        case 'checklist':
            return (
                <WorkflowChecklistField
                    form={form}
                    name={field.name}
                    label={field.label}
                    description={field.description}
                    items={resolveFrom(field.items, context)}
                    disabled={disabled}
                />
            );
        case 'list':
            return (
                <WorkflowListField
                    form={form}
                    name={field.name}
                    label={field.label}
                    itemLabel={field.itemLabel}
                    placeholder={field.placeholder}
                    description={field.description}
                    isRequired={isRequired}
                    disabled={disabled}
                />
            );
        case 'file':
            return (
                <FileUpload
                    form={form}
                    name={field.name}
                    label={field.label}
                    title={field.title}
                    description={field.description}
                    rules={supportingMaterialUploadRules}
                    disabled={disabled}
                    isRequired={isRequired}
                />
            );
        case 'readonly':
            return <ReadOnlyField label={field.label} value={field.value(context)} hint="From the release" />;
    }
}
