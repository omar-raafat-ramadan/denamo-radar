import type { JSX } from 'react';

import Link from 'next/link';

import type { Color } from '@/components/types/Color';
import type { IconType } from '@/components/types/IconType';
import { Button } from '@/components/ui/Button';
import type { ButtonVariant } from '@/components/ui/Button/types/ButtonVariant';

export type SensitiveLinkProps = {
    href: string;
    children: React.ReactNode;
    /** Kept for API compatibility; Radar has no per-link permissions. */
    permissionKey?: string;
    buttonVariant?: ButtonVariant;
    buttonBackgroundColor?: Color;
    buttonPrefixIcon?: IconType;
    buttonPrefixIconColor?: Color;
};
export default function SensitiveLinkButton({
    href,
    children,
    buttonVariant,
    buttonBackgroundColor,
    buttonPrefixIcon,
    buttonPrefixIconColor,
}: SensitiveLinkProps): JSX.Element | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Link href={href}>
            <Button variant={buttonVariant} backgroundColor={buttonBackgroundColor} prefixIcon={buttonPrefixIcon} prefixIconColor={buttonPrefixIconColor}>
                {children}
            </Button>
        </Link>
    );
}
