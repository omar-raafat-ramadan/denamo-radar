'use client';

import type { JSX } from 'react';

import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';

import Combobox from '@/components/forms/Combobox';

import type { Department } from '../types/department';

type DepartmentSelectProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    name: Path<T>;
    departments: Department[];
    label: string;
    placeholder: string;
    emptyMessage: string;
    loading?: boolean;
    disabled?: boolean;
    isRequired?: boolean;
};

export default function DepartmentSelect<T extends FieldValues>({
    form,
    name,
    departments,
    label,
    placeholder,
    emptyMessage,
    loading,
    disabled,
    isRequired,
}: DepartmentSelectProps<T>): JSX.Element {
    return (
        <Combobox
            form={form}
            name={name}
            label={label}
            placeholder={placeholder}
            emptyMessage={emptyMessage}
            options={departments as unknown as T[]}
            idKey={'id' as keyof T}
            labelKey={'name' as keyof T}
            loading={loading}
            disabled={disabled}
            isRequired={isRequired}
            clearable
        />
    );
}
