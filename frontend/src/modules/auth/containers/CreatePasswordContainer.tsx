'use client';

import type { JSX } from 'react';

import Spinner from '@/components/ui/Spinner';

import CreatePasswordForm from '../components/CreatePasswordForm';
import useCreatePassword from '../hooks/useCreatePassword';

export default function CreatePasswordContainer(): JSX.Element {
    const { form, isSubmitting, requirementState, hasToken, onSubmit, t } = useCreatePassword();

    if (!hasToken) {
        return <Spinner />;
    }

    return (
        <CreatePasswordForm
            form={form}
            isSubmitting={isSubmitting}
            requirementState={requirementState}
            onSubmit={onSubmit}
            labels={{
                passwordLabel: t.createPassword.passwordLabel,
                passwordPlaceholder: t.createPassword.passwordPlaceholder,
                confirmLabel: t.createPassword.confirmLabel,
                confirmPlaceholder: t.createPassword.confirmPlaceholder,
                submit: t.createPassword.submit,
                requirementsTitle: t.createPassword.requirements.title,
                requirements: {
                    minLength: t.createPassword.requirements.minLength,
                    uppercase: t.createPassword.requirements.uppercase,
                    lowercase: t.createPassword.requirements.lowercase,
                    number: t.createPassword.requirements.number,
                    special: t.createPassword.requirements.special,
                },
            }}
        />
    );
}
