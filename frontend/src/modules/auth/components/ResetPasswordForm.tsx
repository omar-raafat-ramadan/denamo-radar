'use client';

import type { JSX } from 'react';

import { AlertCircle, Loader2Icon } from 'lucide-react';
import Link from 'next/link';
import type { UseFormReturn } from 'react-hook-form';

import Form from '@/components/forms/Form';
import PasswordInput from '@/components/forms/PasswordInput';
import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';
import Text from '@/components/ui/Text';

import { AUTH_ROUTES } from '../routes/authRoutes';
import type { PasswordRequirementState, ResetPasswordFormValues } from '../types/auth';
import PasswordRequirements from './PasswordRequirements';

type ResetPasswordFormProps = {
    form: UseFormReturn<ResetPasswordFormValues>;
    isSubmitting: boolean;
    requirementState: PasswordRequirementState;
    tokenError: string | null;
    errorMessage: string | null;
    onSubmit: (values: ResetPasswordFormValues) => void;
    labels: {
        passwordLabel: string;
        passwordPlaceholder: string;
        confirmLabel: string;
        confirmPlaceholder: string;
        submit: string;
        requestNewLink: string;
        backToLogin: string;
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

export default function ResetPasswordForm({
    form,
    isSubmitting,
    requirementState,
    tokenError,
    errorMessage,
    onSubmit,
    labels,
}: ResetPasswordFormProps): JSX.Element {
    if (tokenError) {
        return (
            <VStack gap={4} className="w-full items-center text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-red-50 text-red-600 ring-4 ring-red-50/70">
                    <AlertCircle className="size-6" />
                </div>
                <div role="alert">
                    <Text className="text-center text-sm leading-relaxed text-slate-600">
                        {tokenError}
                    </Text>
                </div>
                <Link href={AUTH_ROUTES.forgotPassword} className="w-full">
                    <Button
                        type="button"
                        className="h-11 w-full rounded-xl bg-gradient-to-r from-[#0648c7] via-[#0760fb] to-[#1a75ff] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(7,96,251,0.55)] transition-all duration-200 hover:from-[#053ca8] hover:via-[#0654de] hover:to-[#0760fb]"
                    >
                        {labels.requestNewLink}
                    </Button>
                </Link>
                <Text className="pt-1 text-center text-sm text-slate-500">
                    <Link
                        href={AUTH_ROUTES.login}
                        className="font-semibold text-[#0760fb] underline-offset-4 transition-colors hover:text-[#0544b8] hover:underline"
                    >
                        {labels.backToLogin}
                    </Link>
                </Text>
            </VStack>
        );
    }

    return (
        <Form form={form} onSubmit={onSubmit} className="w-full" autoComplete="off">
            <VStack gap={4} className="w-full">
                {errorMessage ? (
                    <div
                        role="alert"
                        className="w-full rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                    >
                        {errorMessage}
                    </div>
                ) : null}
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
                <Text className="pt-1 text-center text-sm text-slate-500">
                    <Link
                        href={AUTH_ROUTES.login}
                        className="font-semibold text-[#0760fb] underline-offset-4 transition-colors hover:text-[#0544b8] hover:underline"
                    >
                        {labels.backToLogin}
                    </Link>
                </Text>
            </VStack>
        </Form>
    );
}
