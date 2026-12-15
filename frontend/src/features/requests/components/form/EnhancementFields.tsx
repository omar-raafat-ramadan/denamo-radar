'use client';

import type { JSX } from 'react';

import dayjs from 'dayjs';
import { Sparkles } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import { useWatch } from 'react-hook-form';

import DateInput from '@/components/forms/DateInput';
import FileUpload from '@/components/forms/FileUpload';
import MultiSelect from '@/components/forms/MultiSelect';
import TextArea from '@/components/forms/TextArea';
import TextInput from '@/components/forms/TextInput';
import Callout from '@/components/ui/Callout';
import FormSection from '@/components/ui/FormSection';
import { useAffectedDepartments } from '@/features/master-data/hooks/useMasterData';
import { useLocale } from '@/i18n/LocaleProvider';

import { supportingMaterialUploadRules } from '../../constants/requestFormOptions';
import type { RequestAttachment } from '../../types/RequestDetails';
import type { RequestFormValues } from '../../types/RequestFormValues';
import RequestAttachmentList from '../RequestAttachmentList';

const FALLBACK_DEPARTMENTS = [
    { id: 'OPERATIONS', title: 'Operations' },
    { id: 'COMMERCIAL', title: 'Commercial' },
    { id: 'LOGISTICS', title: 'Logistics' },
    { id: 'FINANCE', title: 'Finance' },
    { id: 'OTHER', title: 'Other' },
];

type EnhancementFieldsProps = {
    form: UseFormReturn<RequestFormValues>;
    requestId?: string;
    existingAttachments?: RequestAttachment[];
};

export default function EnhancementFields({ form, requestId, existingAttachments = [] }: EnhancementFieldsProps): JSX.Element {
    const { t } = useLocale();
    const { affectedDepartments: deptOptions } = useAffectedDepartments();
    const [preferredDeliveryDate, selectedDepartments] = useWatch({
        control: form.control,
        name: ['preferredDeliveryDate', 'affectedDepartments'],
    });

    const departmentItems =
        deptOptions.length > 0
            ? deptOptions.map((opt) => ({ id: opt.value, title: opt.label }))
            : FALLBACK_DEPARTMENTS;

    const includesOther = Array.isArray(selectedDepartments) && selectedDepartments.includes('OTHER');

    return (
        <FormSection
            icon={Sparkles}
            tone="violet"
            title={t.form.featureSectionTitle}
            description={t.form.featureSectionDesc}
        >
            <TextArea
                form={form}
                name="currentProcessPainPoint"
                label={t.form.painPointLabel}
                rows={3}
                placeholder={t.form.painPointPlaceholder}
                isRequired
            />
            <TextArea
                form={form}
                name="requestedFunctionality"
                label={t.form.requestedFunctionalityLabel}
                rows={3}
                placeholder={t.form.requestedFunctionalityPlaceholder}
                isRequired
            />
            <TextArea
                form={form}
                name="expectedBusinessOutcome"
                label={t.form.expectedOutcomeLabel}
                rows={3}
                placeholder={t.form.expectedOutcomePlaceholder}
                isRequired
            />
            <MultiSelect
                form={form}
                name="affectedDepartments"
                label={t.form.affectedDeptsLabel}
                placeholder={t.form.affectedDeptsPlaceholder}
                searchPlaceholder="Search departments…"
                emptyMessage="No departments found"
                items={departmentItems}
                isRequired
            />

            {includesOther && (
                <TextInput
                    form={form}
                    name="affectedDepartmentsOther"
                    label={t.form.affectedDeptsOtherLabel}
                    type="text"
                    placeholder="e.g. Customer Support, Master Data"
                />
            )}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <DateInput
                    form={form}
                    name="preferredDeliveryDate"
                    label={t.form.preferredDeliveryDateLabel}
                    placeholder={t.form.preferredDeliveryDatePlaceholder}
                    minDate={dayjs().add(1, 'day').toDate()}
                />
                <TextArea
                    form={form}
                    name="businessDeadlineReason"
                    label={t.form.deadlineReasonLabel}
                    rows={2}
                    placeholder={t.form.deadlineReasonPlaceholder}
                    description={preferredDeliveryDate ? t.form.deadlineReasonRecommended : undefined}
                />
            </div>
            <Callout tone="neutral">{t.form.preferredDateNotice}</Callout>

            {requestId && existingAttachments.length > 0 && (
                <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium">Already attached</p>
                    <RequestAttachmentList requestId={requestId} attachments={existingAttachments} canDelete />
                </div>
            )}
            <FileUpload
                form={form}
                name="supportingMaterial"
                label={t.form.supportingMaterialLabel}
                title={t.form.supportingMaterialTitle}
                description={t.form.supportingMaterialHint}
                rules={supportingMaterialUploadRules}
            />

            <TextArea
                form={form}
                name="additionalNotes"
                label={t.form.additionalDetailsLabel}
                rows={3}
                placeholder={t.form.additionalDetailsPlaceholder}
            />
        </FormSection>
    );
}
