'use client';

import type { JSX } from 'react';

import { Loader2Icon } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';

import Form from '@/components/forms/Form';
import PasswordInput from '@/components/forms/PasswordInput';
import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';

import type { CreatePasswordFormValues, PasswordRequirementState } from '../types/auth';
import PasswordRequirements from './PasswordRequirements';

type CreatePasswordFormProps = {
    form: UseFormReturn<CreatePasswordFormValues>;
    isSubmitting: boolean;
    requirementState: PasswordRequirementState;
    onSubmit: (values: CreatePasswordFormValues) => void;
    labels: {
        passwordLabel: string;
        passwordPlaceholder: string;
        confirmLabel: string;
        confirmPlaceholder: string;
        submit: string;
        requirementsTitle: string;
        requirements: {
            minLength: string;
            uppercase: string;
            lowercase: string;
            number: string;
            special: string;
        };
    };
};

export default function CreatePasswordForm({
    form,
    isSubmitting,
    requirementState,
    onSubmit,
    labels,
}: CreatePasswordFormProps): JSX.Element {
    return (
        <Form form={form} onSubmit={onSubmit} className="w-full" autoComplete="off">
            <VStack gap={4} className="w-full">
                <PasswordInput
                    form={form}
                    name="password"
                    label={labels.passwordLabel}
                    placeholder={labels.passwordPlaceholder}
                    isRequired
                    autoComplete="new-password"
                    disabled={isSubmitting}
                />
                <PasswordInput
                    form={form}
                    name="confirmPassword"
                    label={labels.confirmLabel}
                    placeholder={labels.confirmPlaceholder}
                    isRequired
                    autoComplete="new-password"
                    disabled={isSubmitting}
                />
                <PasswordRequirements
                    state={requirementState}
                    title={labels.requirementsTitle}
                    labels={labels.requirements}
                />
                <Button
                    type="submit"
                    className="mt-1 h-11 w-full rounded-xl bg-gradient-to-r from-[#0648c7] via-[#0760fb] to-[#1a75ff] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(7,96,251,0.55)] transition-all duration-200 hover:from-[#053ca8] hover:via-[#0654de] hover:to-[#0760fb] hover:shadow-[0_14px_28px_-6px_rgba(7,96,251,0.65)]"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? <Loader2Icon className="size-4 animate-spin" /> : null}
                    {labels.submit}
                </Button>
            </VStack>
        </Form>
    );
}
