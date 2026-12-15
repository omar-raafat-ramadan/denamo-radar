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

import { currentUser } from '../../constants/mockRequests';
import { titleLength } from '../../constants/requestFormOptions';
import { businessImpactOptions, gearModuleOptions, requestTypeOptions, toFilterOptions } from '../../constants/requestOptions';
import type { RequestPerson, RequestType } from '../../types/Request';
import type { RequestFormValues } from '../../types/RequestFormValues';

const typeCards = (Object.keys(requestTypeOptions) as RequestType[]).map((value) => {
    const { formLabel, description, icon, tone } = requestTypeOptions[value];
    return { value, label: formLabel, description, icon, tone };
});
const moduleOptions = toFilterOptions(gearModuleOptions);
const impactOptions = toFilterOptions(businessImpactOptions);

type GeneralInformationFieldsProps = {
    form: UseFormReturn<RequestFormValues>;
    isTypeLocked?: boolean;
    requester?: RequestPerson;
    department?: string;
    approvingHod?: RequestPerson;
};

export default function GeneralInformationFields({
    form,
    isTypeLocked = false,
    requester = currentUser,
    department = currentUser.department,
    approvingHod = currentUser.approvingHod,
}: GeneralInformationFieldsProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [requestType, gearModule, businessImpact] = useWatch({ control: form.control, name: ['requestType', 'gearModule', 'businessImpact'] });
    const isCritical = businessImpact === 'critical';

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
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
                    name="gearModule"
                    label="Gear module"
                    placeholder="Select the Gear module"
                    emptyMessage="No modules available"
                    options={moduleOptions}
                    idKey="value"
                    labelKey="label"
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

            {gearModule === 'other' && (
                <TextInput form={form} name="otherModule" label="Other module" type="text" placeholder="Which module or system is this about?" isRequired />
            )}

            {isCritical && requestType === 'defect' && (
                <Callout tone="red" icon={ShieldAlert} title="Critical defects skip HOD approval">
                    This request goes straight to Technology triage, and {approvingHod.name} will be notified.
                </Callout>
            )}
            {isCritical && requestType === 'enhancement' && (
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
                <ReadOnlyField label="Requester" value={requester.name} />
                <ReadOnlyField label="Department" value={department} />
                <ReadOnlyField label="Approving HOD" value={approvingHod.name} />
            </div>
        </FormSection>
    );
}
