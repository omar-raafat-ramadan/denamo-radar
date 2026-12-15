'use client';

import type { JSX } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Info, Loader2Icon } from 'lucide-react';
import type { Resolver } from 'react-hook-form';
import { useForm, useWatch } from 'react-hook-form';

import Form from '@/components/forms/Form';
import MultiSelect from '@/components/forms/MultiSelect';
import Select from '@/components/forms/Select';
import TextInput from '@/components/forms/TextInput';
import { Button } from '@/components/ui/Button';
import { appConfig } from '@/config/appConfig';
import useFetchDepartments from '@/features/departments/hooks/useFetchDepartments';

import { userNameMaxLength, userRoleOptions, userRoles } from '../constants/userOptions';
import type { UserFormValues } from '../functions/buildUserSchema';
import { buildUserSchema } from '../functions/buildUserSchema';
import useUpdateUser from '../hooks/useUpdateUser';
import type { UserListItem } from '../types/User';

type UserFormProps = {
    user: UserListItem;
    onCancel: () => void;
    onDone: () => void;
};

const schema = buildUserSchema();
const roleSelectOptions = userRoles.map((role) => ({ id: role, name: userRoleOptions[role].label }));

export default function UserForm({ user, onCancel, onDone }: UserFormProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { submit, isPending } = useUpdateUser(user.id);
    const { departments } = useFetchDepartments();
    const form = useForm<UserFormValues>({
        resolver: zodResolver(schema) as Resolver<UserFormValues>,
        mode: appConfig.formValidation.mode,
        defaultValues: { name: user.name, role: user.role, departmentId: user.departmentId, hodDepartmentIds: user.headOf.map((department) => department.id) },
    });
    const hodDepartmentIds = useWatch({ control: form.control, name: 'hodDepartmentIds' }) ?? [];
    const departmentSelectOptions = departments.map((department) => ({ id: department.id, name: department.name }));
    const departmentItems = departments.map((department) => ({ id: department.id, title: department.name }));
    // Each department has a single HOD, so picking one that someone else heads takes it over from them.
    const takeovers = departments.filter((department) => hodDepartmentIds.includes(department.id) && department.hod && department.hod.id !== user.id);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function onSubmit(values: UserFormValues): void {
        submit({ name: values.name.trim(), role: values.role, departmentId: values.departmentId, hodDepartmentIds: values.hodDepartmentIds }, onDone);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Form<UserFormValues> form={form} onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
                <TextInput form={form} name="name" type="text" label="Name" placeholder="Full name" maxLength={userNameMaxLength} isRequired />

                <div className="flex flex-col gap-1.5">
                    <span className="text-sm leading-none font-medium">Email</span>
                    <span className="rounded-md border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">{user.email}</span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Select form={form} name="role" label="Role" options={roleSelectOptions} idKey="id" labelKey="name" placeholder="Select a role" emptyMessage="No roles" isRequired />
                    <Select
                        form={form}
                        name="departmentId"
                        label="Department"
                        options={departmentSelectOptions}
                        idKey="id"
                        labelKey="name"
                        placeholder="Select a department"
                        emptyMessage="No departments"
                        isRequired
                    />
                </div>

                <div className="flex flex-col gap-3">
                    <MultiSelect
                        form={form}
                        name="hodDepartmentIds"
                        label="Head of department for"
                        items={departmentItems}
                        placeholder={user.isActive ? 'Not a HOD' : 'Inactive users can’t be a HOD'}
                        emptyMessage="No departments"
                        disabled={!user.isActive}
                    />
                    <p className="text-xs text-muted-foreground">Requests from these departments are sent to {user.name} for approval. Select none to make them a regular user.</p>
                    {takeovers.length > 0 && (
                        <div role="status" className="flex items-start gap-2 rounded-lg bg-amber-500/10 px-3 py-2.5 text-xs text-amber-800 dark:text-amber-300">
                            <Info className="mt-0.5 size-3.5 shrink-0" />
                            <span>
                                {takeovers.map((department) => `${department.hod?.name} will no longer be HOD of ${department.name}`).join('. ')}.
                            </span>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
                    Cancel
                </Button>
                <Button type="submit" disabled={isPending} className="sm:min-w-32">
                    {isPending && <Loader2Icon className="size-4 animate-spin" />}
                    Save changes
                </Button>
            </div>
        </Form>
    );
}
