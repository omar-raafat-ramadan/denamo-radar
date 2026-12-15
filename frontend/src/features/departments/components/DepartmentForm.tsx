'use client';

import type { JSX } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2Icon } from 'lucide-react';
import type { Resolver } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import Form from '@/components/forms/Form';
import Select from '@/components/forms/Select';
import TextInput from '@/components/forms/TextInput';
import { Button } from '@/components/ui/Button';
import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';
import { userRoleOptions } from '@/features/users/constants/userOptions';
import useFetchUsers from '@/features/users/hooks/useFetchUsers';

import { departmentNameMaxLength } from '../constants/departmentValidation';
import type { DepartmentFormValues } from '../functions/buildDepartmentSchema';
import { buildDepartmentSchema, noHodValue } from '../functions/buildDepartmentSchema';
import useSaveDepartment from '../hooks/useSaveDepartment';
import type { DepartmentListItem } from '../types/Department';

type DepartmentFormProps = {
    /** The department being edited, or null to create a new one. */
    department: DepartmentListItem | null;
    onCancel: () => void;
    onDone: () => void;
};

const schema = buildDepartmentSchema();

export default function DepartmentForm({ department, onCancel, onDone }: DepartmentFormProps): JSX.Element {
    const { t } = useLocale();
    const p = t.pages;
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { submit, isPending } = useSaveDepartment(department?.id ?? null);
    const { users } = useFetchUsers();
    const form = useForm<DepartmentFormValues>({
        resolver: zodResolver(schema) as Resolver<DepartmentFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: { name: department?.name ?? '', hodId: department?.hodId ?? noHodValue },
    });
    const hodOptions = [
        { id: noHodValue, name: p.notAHod },
        ...users.filter((user) => user.isActive).map((user) => ({ id: user.id, name: `${user.name} · ${userRoleOptions[user.role].label}` })),
    ];

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function onSubmit(values: DepartmentFormValues): void {
        submit({ name: values.name.trim(), hodId: values.hodId === noHodValue ? null : values.hodId }, onDone);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Form<DepartmentFormValues> form={form} onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
                <TextInput form={form} name="name" type="text" label={p.departmentName} placeholder={p.departmentNamePlaceholder} maxLength={departmentNameMaxLength} isRequired />
                <Select
                    form={form}
                    name="hodId"
                    label={p.hodField}
                    description="The HOD approves requests raised by this department’s members."
                    options={hodOptions}
                    idKey="id"
                    labelKey="name"
                    placeholder={p.selectUser}
                    emptyMessage={p.noActiveUsers}
                />
            </div>

            <div className="flex flex-col-reverse gap-2 border-t bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
                    {t.common.cancel}
                </Button>
                <Button type="submit" disabled={isPending} className="sm:min-w-36">
                    {isPending && <Loader2Icon className="size-4 animate-spin" />}
                    {department ? t.common.saveChanges : p.createDepartment}
                </Button>
            </div>
        </Form>
    );
}
