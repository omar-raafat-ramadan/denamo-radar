'use client';

import type { JSX } from 'react';

import { Bug } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import { useWatch } from 'react-hook-form';

import FileUpload from '@/components/forms/FileUpload';
import RadioCards from '@/components/forms/RadioCards';
import Select from '@/components/forms/Select';
import TextArea from '@/components/forms/TextArea';
import TextInput from '@/components/forms/TextInput';
import FormSection from '@/components/ui/FormSection';
import { useLocale } from '@/i18n/LocaleProvider';

import {
    affectedUsersOptions,
    deviceBrowserOptions,
    evidenceUploadRules,
    issueFrequencyOptions,
    workaroundOptions,
} from '../../constants/requestFormOptions';
import type { RequestAttachment } from '../../types/RequestDetails';
import type { RequestFormValues } from '../../types/RequestFormValues';
import RequestAttachmentList from '../RequestAttachmentList';

type DefectFieldsProps = {
    form: UseFormReturn<RequestFormValues>;
    requestId?: string;
    existingAttachments?: RequestAttachment[];
};

export default function DefectFields({ form, requestId, existingAttachments = [] }: DefectFieldsProps): JSX.Element {
    const { t } = useLocale();
    const workaroundAvailable = useWatch({ control: form.control, name: 'workaroundAvailable' });

    const localizedWorkaroundOptions = workaroundOptions.map((opt) => ({
        value: opt.value,
        label:
            opt.value === 'yes' ? t.common.yes : opt.value === 'no' ? t.common.no : t.common.notSure,
    }));

    return (
        <FormSection
            icon={Bug}
            tone="red"
            title={t.form.defectSectionTitle}
            description={t.form.defectSectionDesc}
        >
            <TextInput
                form={form}
                name="affectedScreen"
                label={t.form.affectedScreenLabel}
                type="text"
                placeholder={t.form.affectedScreenPlaceholder}
                isRequired
            />
            <TextArea
                form={form}
                name="stepsToReproduce"
                label={t.form.stepsToReproduceLabel}
                rows={4}
                placeholder={t.form.stepsToReproducePlaceholder}
                isRequired
            />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <TextArea
                    form={form}
                    name="actualResult"
                    label={t.form.actualResultLabel}
                    rows={3}
                    placeholder={t.form.actualResultPlaceholder}
                    isRequired
                />
                <TextArea
                    form={form}
                    name="expectedResult"
                    label={t.form.expectedResultLabel}
                    rows={3}
                    placeholder={t.form.expectedResultPlaceholder}
                    isRequired
                />
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <Select
                    form={form}
                    name="issueFrequency"
                    label={t.form.issueFrequencyLabel}
                    placeholder={t.form.issueFrequencyPlaceholder}
                    emptyMessage="No options"
                    options={issueFrequencyOptions}
                    idKey="value"
                    labelKey="label"
                    isRequired
                />
                <Select
                    form={form}
                    name="whoIsAffected"
                    label={t.form.whoIsAffectedLabel}
                    placeholder={t.form.whoIsAffectedPlaceholder}
                    emptyMessage="No options"
                    options={affectedUsersOptions}
                    idKey="value"
                    labelKey="label"
                    isRequired
                />
                <Select
                    form={form}
                    name="deviceBrowser"
                    label={t.form.deviceBrowserLabel}
                    placeholder={t.form.deviceBrowserPlaceholder}
                    emptyMessage="No options"
                    options={deviceBrowserOptions}
                    idKey="value"
                    labelKey="label"
                    isRequired
                />
            </div>

            <RadioCards
                form={form}
                name="workaroundAvailable"
                label={t.form.workaroundLabel}
                options={localizedWorkaroundOptions}
                variant="pill"
            />
            {workaroundAvailable === 'yes' && (
                <TextArea
                    form={form}
                    name="workaroundDescription"
                    label={t.form.workaroundDescLabel}
                    rows={3}
                    placeholder={t.form.workaroundDescPlaceholder}
                    isRequired
                />
            )}

            {requestId && existingAttachments.length > 0 && (
                <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium">Already attached</p>
                    <RequestAttachmentList requestId={requestId} attachments={existingAttachments} canDelete />
                </div>
            )}
            <FileUpload
                form={form}
                name="evidence"
                label={t.form.evidenceLabel}
                title={t.form.evidenceTitle}
                description={t.form.evidenceHint}
                rules={evidenceUploadRules}
                isRequired={existingAttachments.length === 0}
            />

            <TextArea
                form={form}
                name="additionalNotes"
                label={t.form.additionalNotesLabel}
                rows={3}
                placeholder={t.form.additionalNotesPlaceholder}
            />
        </FormSection>
    );
}
