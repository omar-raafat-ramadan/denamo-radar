import type { JSX } from 'react';

import dayjs from 'dayjs';
import { Sparkles } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import { useWatch } from 'react-hook-form';

import DateInput from '@/components/forms/DateInput';
import FileUpload from '@/components/forms/FileUpload';
import MultiSelect from '@/components/forms/MultiSelect';
import TextArea from '@/components/forms/TextArea';
import Callout from '@/components/ui/Callout';
import FormSection from '@/components/ui/FormSection';

import { affectedDepartmentOptions, supportingMaterialUploadRules } from '../../constants/requestFormOptions';
import type { RequestFormValues } from '../../types/RequestFormValues';
import type { RequestAttachment } from '../../types/RequestDetails';
import RequestAttachmentList from '../RequestAttachmentList';

const departmentItems = affectedDepartmentOptions.map((option) => ({ ...option }));

type EnhancementFieldsProps = {
    form: UseFormReturn<RequestFormValues>;
    existingAttachments?: RequestAttachment[];
};

export default function EnhancementFields({ form, existingAttachments = [] }: EnhancementFieldsProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const preferredDeliveryDate = useWatch({ control: form.control, name: 'preferredDeliveryDate' });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <FormSection
            icon={Sparkles}
            tone="violet"
            title="Feature / enhancement details"
            description="Describe the business need so the Product team can evaluate its value."
        >
            <TextArea
                form={form}
                name="currentProcess"
                label="Current process / pain point"
                rows={3}
                placeholder="How is this done today, and what makes it difficult?"
                isRequired
            />
            <TextArea
                form={form}
                name="requestedFunctionality"
                label="Requested functionality"
                rows={3}
                placeholder="What should the system do?"
                isRequired
            />
            <TextArea
                form={form}
                name="expectedBusinessOutcome"
                label="Expected business outcome"
                rows={3}
                placeholder="e.g. Save 2 hours per day for the dispatch team, reduce order errors by 30%"
                isRequired
            />
            <MultiSelect
                form={form}
                name="affectedDepartments"
                label="Users / departments affected"
                placeholder="Select departments"
                searchPlaceholder="Search departments…"
                emptyMessage="No departments found"
                items={departmentItems}
                isRequired
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <DateInput
                    form={form}
                    name="preferredDeliveryDate"
                    label="Preferred delivery date"
                    placeholder="Pick a date"
                    minDate={dayjs().add(1, 'day').toDate()}
                />
                <TextArea
                    form={form}
                    name="businessDeadlineReason"
                    label="Reason / business deadline"
                    rows={2}
                    placeholder="e.g. Needed before the Q1 price list launch"
                    description={preferredDeliveryDate ? 'Recommended — explain why this date matters.' : undefined}
                />
            </div>
            <Callout tone="neutral">A preferred delivery date helps planning but isn&apos;t a delivery commitment.</Callout>

            {existingAttachments.length > 0 && (
                <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium">Already attached</p>
                    <RequestAttachmentList attachments={existingAttachments} />
                </div>
            )}
            <FileUpload
                form={form}
                name="supportingMaterial"
                label="Supporting material"
                title="Upload mockups, documents or examples"
                description="Optional — screenshots, process documents or spreadsheets."
                rules={supportingMaterialUploadRules}
            />

            <TextArea form={form} name="additionalDetails" label="Additional details" rows={3} placeholder="Anything else the Product team should know?" />
        </FormSection>
    );
}
