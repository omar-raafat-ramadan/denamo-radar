'use client';

import type { JSX } from 'react';

import { Loader2Icon } from 'lucide-react';
import Link from 'next/link';
import type { UseFormReturn } from 'react-hook-form';

import Form from '@/components/forms/Form';
import TextInput from '@/components/forms/TextInput';
import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';
import Text from '@/components/ui/Text';

import { AUTH_ROUTES } from '../routes/authRoutes';
import type { RegisterFormValues } from '../types/auth';
import type { Department } from '../types/department';
import DepartmentSelect from './DepartmentSelect';

type RegisterFormProps = {
    form: UseFormReturn<RegisterFormValues>;
    departments: Department[];
    isDepartmentsLoading: boolean;
    isSubmitting: boolean;
    onSubmit: (values: RegisterFormValues) => void;
    labels: {
        nameLabel: string;
        namePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        departmentLabel: string;
        departmentPlaceholder: string;
        departmentEmpty: string;
        submit: string;
        loginPrompt: string;
        loginLink: string;
    };
};

export default function RegisterForm({
    form,
    departments,
    isDepartmentsLoading,
    isSubmitting,
    onSubmit,
    labels,
}: RegisterFormProps): JSX.Element {
    return (
        <Form form={form} onSubmit={onSubmit} className="w-full" autoComplete="on">
            <VStack gap={6} className="w-full">
                <TextInput
                    form={form}
                    name="name"
                    type="text"
                    label={labels.nameLabel}
                    placeholder={labels.namePlaceholder}
                    isRequired
                    autoComplete="name"
                    disabled={isSubmitting}
                />
                <TextInput
                    form={form}
                    name="email"
                    type="email"
                    label={labels.emailLabel}
                    placeholder={labels.emailPlaceholder}
                    isRequired
                    autoComplete="email"
                    disabled={isSubmitting}
                />
                <DepartmentSelect
                    form={form}
                    name="departmentId"
                    departments={departments}
                    label={labels.departmentLabel}
                    placeholder={labels.departmentPlaceholder}
                    emptyMessage={labels.departmentEmpty}
                    loading={isDepartmentsLoading}
                    disabled={isSubmitting}
                    isRequired
                />
                <Button
                    type="submit"
                    className="mt-1 h-12 w-full rounded-xl bg-gradient-to-r from-[#0648c7] via-[#0760fb] to-[#1a75ff] text-[0.96875rem] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(7,96,251,0.55)] transition-all duration-200 hover:from-[#053ca8] hover:via-[#0654de] hover:to-[#0760fb] hover:shadow-[0_14px_28px_-6px_rgba(7,96,251,0.65)]"
                    disabled={isSubmitting || isDepartmentsLoading}
                >
                    {isSubmitting ? <Loader2Icon className="size-4 animate-spin" /> : null}
                    {labels.submit}
                </Button>
                <Text className="w-full pt-1 text-center text-sm text-slate-500">
                    {labels.loginPrompt}{' '}
                    <Link
                        href={AUTH_ROUTES.login}
                        className="font-semibold text-[#0760fb] underline-offset-4 transition-colors hover:text-[#0544b8] hover:underline"
                    >
                        {labels.loginLink}
                    </Link>
                </Text>
            </VStack>
        </Form>
    );
}
