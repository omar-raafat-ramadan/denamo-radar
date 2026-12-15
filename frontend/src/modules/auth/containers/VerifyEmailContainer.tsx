'use client';

import type { JSX } from 'react';

import VerificationStatus from '../components/VerificationStatus';
import useVerifyEmail from '../hooks/useVerifyEmail';

export default function VerifyEmailContainer(): JSX.Element {
    const { status, message } = useVerifyEmail();

    return <VerificationStatus status={status} message={message} />;
}
