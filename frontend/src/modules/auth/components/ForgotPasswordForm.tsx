'use client';

import type { JSX } from 'react';

import { CheckCircle2, Loader2Icon } from 'lucide-react';
import Link from 'next/link';
import type { UseFormReturn } from 'react-hook-form';

import Form from '@/components/forms/Form';
import TextInput from '@/components/forms/TextInput';
import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';
import Text from '@/components/ui/Text';

import { AUTH_ROUTES } from '../routes/authRoutes';
import type { ForgotPasswordFormValues } from '../types/auth';

type ForgotPasswordFormProps = {
    form: UseFormReturn<ForgotPasswordFormValues>;
    isSubmitting: boolean;
    isSuccess: boolean;
    successDescription: string;
    errorMessage: string | null;
    onSubmit: (values: ForgotPasswordFormValues) => void;
    onReset: () => void;
    labels: {
        emailLabel: string;
        emailPlaceholder: string;
        submit: string;
        successTitle: string;
        sendAnother: string;
        backToLogin: string;
    };
};

export default function ForgotPasswordForm({
    form,
    isSubmitting,
    isSuccess,
    successDescription,
    errorMessage,
    onSubmit,
    onReset,
    labels,
}: ForgotPasswordFormProps): JSX.Element {
    if (isSuccess) {
        return (
            <VStack gap={4} className="w-full items-center text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-4 ring-emerald-50/70">
                    <CheckCircle2 className="size-6" />
                </div>
                <VStack gap={1} className="w-full items-center text-center">
                    <Text className="text-base font-semibold text-[#081d45]">{labels.successTitle}</Text>
                    <Text className="text-center text-sm leading-relaxed text-slate-500">
                        {successDescription}
                    </Text>
                </VStack>
                <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full rounded-xl"
                    onClick={onReset}
                >
                    {labels.sendAnother}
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
        );
    }

    return (
        <Form form={form} onSubmit={onSubmit} className="w-full" autoComplete="on">
            <VStack gap={4} className="w-full">
                {errorMessage ? (
                    <div
                        role="alert"
                        className="w-full rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                    >
                        {errorMessage}
                    </div>
                ) : null}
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
