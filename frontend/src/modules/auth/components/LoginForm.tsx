'use client';

import type { JSX } from 'react';

import { Loader2Icon } from 'lucide-react';
import Link from 'next/link';
import type { UseFormReturn } from 'react-hook-form';

import Form from '@/components/forms/Form';
import PasswordInput from '@/components/forms/PasswordInput';
import TextInput from '@/components/forms/TextInput';
import VStack from '@/components/layout/VStack';
import { Button } from '@/components/ui/Button';
import Text from '@/components/ui/Text';

import { AUTH_ROUTES } from '../routes/authRoutes';
import type { LoginFormValues } from '../types/auth';

type LoginFormProps = {
    form: UseFormReturn<LoginFormValues>;
    isSubmitting: boolean;
    onSubmit: (values: LoginFormValues) => void;
    labels: {
        emailLabel: string;
        emailPlaceholder: string;
        passwordLabel: string;
        passwordPlaceholder: string;
        forgotPasswordLink: string;
        submit: string;
        registerPrompt: string;
        registerLink: string;
    };
};

export default function LoginForm({ form, isSubmitting, onSubmit, labels }: LoginFormProps): JSX.Element {
    return (
        <Form form={form} onSubmit={onSubmit} className="w-full" autoComplete="on">
            <VStack gap={6} className="w-full">
                <TextInput
                    form={form}
                    name="email"
                    type="email"
                    label={labels.emailLabel}
                    placeholder={labels.emailPlaceholder}
                    isRequired
                    autoComplete="username"
                    disabled={isSubmitting}
                />
                <div className="flex w-full flex-col gap-2">
                    <PasswordInput
                        form={form}
                        name="password"
                        label={labels.passwordLabel}
                        placeholder={labels.passwordPlaceholder}
                        isRequired
                        autoComplete="current-password"
                        disabled={isSubmitting}
                    />
                    <div className="flex w-full justify-end">
                        <Link
                            href={AUTH_ROUTES.forgotPassword}
                            className="text-sm font-medium text-[#0760fb] underline-offset-4 transition-colors hover:text-[#0544b8] hover:underline"
                        >
                            {labels.forgotPasswordLink}
                        </Link>
                    </div>
                </div>
                <Button
                    type="submit"
                    className="h-12 w-full rounded-xl bg-gradient-to-r from-[#0648c7] via-[#0760fb] to-[#1a75ff] text-[0.96875rem] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(7,96,251,0.55)] transition-all duration-200 hover:from-[#053ca8] hover:via-[#0654de] hover:to-[#0760fb] hover:shadow-[0_14px_28px_-6px_rgba(7,96,251,0.65)]"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? <Loader2Icon className="size-4 animate-spin" /> : null}
                    {labels.submit}
                </Button>
                <Text className="w-full pt-1 text-center text-sm text-slate-500">
                    {labels.registerPrompt}{' '}
                    <Link
                        href={AUTH_ROUTES.register}
                        className="font-semibold text-[#0760fb] underline-offset-4 transition-colors hover:text-[#0544b8] hover:underline"
                    >
                        {labels.registerLink}
                    </Link>
                </Text>
            </VStack>
        </Form>
    );
}
