'use client';

import type { JSX } from 'react';

import { ClipboardList, ShieldAlert } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import { useWatch } from 'react-hook-form';

import RadioCards from '@/components/forms/RadioCards';
import Select from '@/components/forms/Select';
import TextInput from '@/components/forms/TextInput';
import Callout from '@/components/ui/Callout';
import FormSection from '@/components/ui/FormSection';
import ReadOnlyField from '@/components/ui/ReadOnlyField';
import { useBusinessImpacts, useGearModules } from '@/features/master-data/hooks/useMasterData';

import { titleLength } from '../../constants/requestFormOptions';
import { businessImpactOptions, requestTypeOptions, toFilterOptions } from '../../constants/requestOptions';
import type { RequestType } from '../../types/Request';
import type { RequestFormValues } from '../../types/RequestFormValues';

const typeCards = (Object.keys(requestTypeOptions) as RequestType[]).map((value) => {
    const { formLabel, description, icon, tone } = requestTypeOptions[value];
    return { value, label: formLabel, description, icon, tone };
});
const fallbackImpactOptions = toFilterOptions(businessImpactOptions);

type GeneralInformationFieldsProps = {
    form: UseFormReturn<RequestFormValues>;
    isTypeLocked?: boolean;
    requesterName: string;
    departmentName: string;
    approvingHodName: string;
};

export default function GeneralInformationFields({
    form,
    isTypeLocked = false,
    requesterName,
    departmentName,
    approvingHodName,
}: GeneralInformationFieldsProps): JSX.Element {
    const { gearModules, isLoading: isLoadingModules } = useGearModules(false);
    const { businessImpacts } = useBusinessImpacts();

    const [requestType, gearModuleId, businessImpact] = useWatch({
        control: form.control,
        name: ['requestType', 'gearModuleId', 'businessImpact'],
    });

    const selectedModule = gearModules.find((m) => m.id === gearModuleId);
    const isCritical = businessImpact === 'CRITICAL';

    const impactOptions =
        businessImpacts.length > 0
            ? businessImpacts.map((opt) => ({ value: opt.value, label: opt.label }))
            : fallbackImpactOptions;

    return (
        <FormSection
            icon={ClipboardList}
            title="General information"
            description="Pick the request type and tell us what it's about so we can route it to the right team."
        >
            <RadioCards
                form={form}
                name="requestType"
                label="Request type"
                options={typeCards}
                description={isTypeLocked ? 'The request type can’t be changed after the request is created.' : undefined}
                disabled={isTypeLocked}
                isRequired
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Select
                    form={form}
                    name="gearModuleId"
                    label="Gear module"
                    placeholder={isLoadingModules ? 'Loading modules…' : 'Select the Gear module'}
                    emptyMessage="No modules available"
                    options={gearModules}
                    idKey="id"
                    labelKey="name"
                    disabled={isLoadingModules}
                    isRequired
                />
                <Select
                    form={form}
                    name="businessImpact"
                    label="Business impact"
                    placeholder="Select business impact"
                    emptyMessage="No options"
                    options={impactOptions}
                    idKey="value"
                    labelKey="label"
                    description="Your proposal — Technology confirms severity and priority."
                    isRequired
                />
            </div>

            {selectedModule?.isOther && (
                <TextInput
                    form={form}
                    name="gearModuleOther"
                    label="Specify other module"
                    type="text"
                    placeholder="Which module or system is this about?"
                    isRequired
                />
            )}

            {isCritical && requestType === 'DEFECT' && (
                <Callout tone="red" icon={ShieldAlert} title="Critical defects skip HOD approval">
                    This request goes straight to Technology review, and {approvingHodName} will be notified.
                </Callout>
            )}
            {isCritical && requestType === 'FEATURE' && (
                <Callout tone="amber" title="HOD approval is still required">
                    New feature requests are reviewed by your HOD first, even when the business impact is critical.
                </Callout>
            )}

            <TextInput
                form={form}
                name="title"
                label="Request title"
                type="text"
                placeholder="Briefly describe the issue or request"
                description={`${titleLength.min}–${titleLength.max} characters`}
                maxLength={titleLength.max}
                isRequired
            />

            <TextInput
                form={form}
                name="relatedRecordId"
                label="Related record ID"
                type="text"
                placeholder="e.g. SO-001245, PO-003210, SKU-10023"
                description="Optional — the sales order, purchase order or item this relates to."
            />

            <div className="grid grid-cols-1 gap-5 rounded-lg bg-muted/30 p-4 sm:grid-cols-3">
                <ReadOnlyField label="Requester" value={requesterName} />
                <ReadOnlyField label="Department" value={departmentName} />
                <ReadOnlyField label="Approving HOD" value={approvingHodName} />
            </div>
        </FormSection>
    );
}
