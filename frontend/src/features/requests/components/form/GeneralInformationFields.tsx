'use client';

import type { JSX } from 'react';

import { ClipboardList, ShieldAlert } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import { useWatch } from 'react-hook-form';

import Select from '@/components/forms/Select';
import TextInput from '@/components/forms/TextInput';
import Callout from '@/components/ui/Callout';
import FormSection from '@/components/ui/FormSection';
import ReadOnlyField from '@/components/ui/ReadOnlyField';
import { useBusinessImpacts, useGearModules } from '@/features/master-data/hooks/useMasterData';
import { useLocale } from '@/i18n/LocaleProvider';

import { titleLength } from '../../constants/requestFormOptions';
import { businessImpactOptions } from '../../constants/requestOptions';
import type { BusinessImpact } from '../../types/Request';
import type { RequestFormValues } from '../../types/RequestFormValues';

type GeneralInformationFieldsProps = {
    form: UseFormReturn<RequestFormValues>;
    requesterName: string;
    departmentName: string;
    approvingHodName: string;
};

export default function GeneralInformationFields({
    form,
    requesterName,
    departmentName,
    approvingHodName,
}: GeneralInformationFieldsProps): JSX.Element {
    const { t, locale } = useLocale();
    const { gearModules, isLoading: isLoadingModules } = useGearModules(false);
    const { businessImpacts } = useBusinessImpacts();

    const [requestType, gearModuleId, businessImpact] = useWatch({
        control: form.control,
        name: ['requestType', 'gearModuleId', 'businessImpact'],
    });

    const selectedModule = gearModules.find((m) => m.id === gearModuleId);
    const isCritical = businessImpact === 'CRITICAL';

    const impactOptions =
        locale === 'en' && businessImpacts.length > 0
            ? businessImpacts.map((opt) => ({ value: opt.value, label: opt.label }))
            : (Object.keys(businessImpactOptions) as BusinessImpact[]).map((value) => ({
                  value,
                  label: t.impacts[value],
              }));

    return (
        <FormSection
            icon={ClipboardList}
            title={t.form.generalInfoTitle}
            description={t.form.generalInfoDesc}
        >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Select
                    form={form}
                    name="gearModuleId"
                    label={t.form.gearModuleLabel}
                    placeholder={isLoadingModules ? 'Loading…' : t.form.gearModulePlaceholder}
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
                    label={t.form.businessImpactLabel}
                    placeholder={t.form.businessImpactPlaceholder}
                    emptyMessage="No options"
                    options={impactOptions}
                    idKey="value"
                    labelKey="label"
                    description={t.form.businessImpactDesc}
                    isRequired
                />
            </div>

            {selectedModule?.isOther && (
                <TextInput
                    form={form}
                    name="gearModuleOther"
                    label={t.form.gearModuleOtherLabel}
                    type="text"
                    placeholder={t.form.gearModuleOtherPlaceholder}
                    isRequired
                />
            )}

            {isCritical && requestType === 'DEFECT' && (
                <Callout tone="red" icon={ShieldAlert} title={t.form.criticalDefectTitle}>
                    {t.form.criticalDefectNotice}
                </Callout>
            )}
            {isCritical && requestType === 'FEATURE' && (
                <Callout tone="amber" title={t.form.criticalFeatureTitle}>
                    {t.form.criticalFeatureNotice}
                </Callout>
            )}

            <TextInput
                form={form}
                name="title"
                label={t.form.titleLabel}
                type="text"
                placeholder={t.form.titlePlaceholder}
                description={t.form.titleGuidance}
                maxLength={titleLength.max}
                isRequired
            />

            <TextInput
                form={form}
                name="relatedRecordId"
                label={t.form.relatedRecordLabel}
                type="text"
                placeholder={t.form.relatedRecordPlaceholder}
                description={t.form.relatedRecordDesc}
            />

            <div className="grid grid-cols-1 gap-5 rounded-lg bg-muted/30 p-4 sm:grid-cols-3">
                <ReadOnlyField label={t.form.requesterLabel} value={requesterName} />
                <ReadOnlyField label={t.form.departmentLabel} value={departmentName} />
                <ReadOnlyField label={t.form.approvingHodLabel} value={approvingHodName} />
            </div>
        </FormSection>
    );
}
