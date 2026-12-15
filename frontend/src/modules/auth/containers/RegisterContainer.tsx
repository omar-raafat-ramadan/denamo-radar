'use client';

import type { JSX } from 'react';

import RegisterForm from '../components/RegisterForm';
import useRegister from '../hooks/useRegister';

export default function RegisterContainer(): JSX.Element {
    const { form, departments, isDepartmentsLoading, isSubmitting, onSubmit, t } = useRegister();

    return (
        <RegisterForm
            form={form}
            departments={departments}
            isDepartmentsLoading={isDepartmentsLoading}
            isSubmitting={isSubmitting}
            onSubmit={onSubmit}
            labels={{
                nameLabel: t.register.nameLabel,
                namePlaceholder: t.register.namePlaceholder,
                emailLabel: t.register.emailLabel,
                emailPlaceholder: t.register.emailPlaceholder,
                departmentLabel: t.register.departmentLabel,
                departmentPlaceholder: t.register.departmentPlaceholder,
                departmentEmpty: t.register.departmentEmpty,
                submit: t.register.submit,
                loginPrompt: t.register.loginPrompt,
                loginLink: t.register.loginLink,
            }}
        />
    );
}
