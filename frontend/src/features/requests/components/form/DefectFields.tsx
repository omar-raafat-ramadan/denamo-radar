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
    const workaroundAvailable = useWatch({ control: form.control, name: 'workaroundAvailable' });

    return (
        <FormSection
            icon={Bug}
            tone="red"
            title="Defect details"
            description="Help the Technology team reproduce and fix the issue quickly."
        >
            <TextInput
                form={form}
                name="affectedScreen"
                label="Affected screen / function"
                type="text"
                placeholder="e.g. Sales Orders > Create SO > Confirm"
                isRequired
            />
            <TextArea
                form={form}
                name="stepsToReproduce"
                label="Steps to reproduce"
                rows={4}
                placeholder={'1. Open Sales Orders\n2. Create a new SO\n3. Click Confirm\n4. Observe what happens'}
                isRequired
            />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <TextArea
                    form={form}
                    name="actualResult"
                    label="Actual result"
                    rows={3}
                    placeholder="The screen keeps loading and the sales order is not created."
                    isRequired
                />
                <TextArea
                    form={form}
                    name="expectedResult"
                    label="Expected result"
                    rows={3}
                    placeholder="The sales order is created and shows an SO number."
                    isRequired
                />
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <Select
                    form={form}
                    name="issueFrequency"
                    label="Issue frequency"
                    placeholder="Select frequency"
                    emptyMessage="No options"
                    options={issueFrequencyOptions}
                    idKey="value"
                    labelKey="label"
                    isRequired
                />
                <Select
                    form={form}
                    name="whoIsAffected"
                    label="Who is affected?"
                    placeholder="Select affected users"
                    emptyMessage="No options"
                    options={affectedUsersOptions}
                    idKey="value"
                    labelKey="label"
                    isRequired
                />
                <Select
                    form={form}
                    name="deviceBrowser"
                    label="Device / browser"
                    placeholder="Select device or browser"
                    emptyMessage="No options"
                    options={deviceBrowserOptions}
                    idKey="value"
                    labelKey="label"
                    isRequired
                />
            </div>

            <RadioCards form={form} name="workaroundAvailable" label="Workaround available?" options={workaroundOptions} variant="pill" />
            {workaroundAvailable === 'yes' && (
                <TextArea
                    form={form}
                    name="workaroundDescription"
                    label="Workaround description"
                    rows={3}
                    placeholder="How are you getting around the issue for now?"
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
                label="Evidence: screenshot or video"
                title="Upload a screenshot or screen recording"
                description="Attach at least one image or short video showing the issue (PNG, JPG, WEBP, MP4, MOV; max 5 files, 100 MB each)."
                rules={evidenceUploadRules}
                isRequired={existingAttachments.length === 0}
            />

            <TextArea form={form} name="additionalNotes" label="Additional notes" rows={3} placeholder="Anything else that might help us investigate?" />
        </FormSection>
    );
}
