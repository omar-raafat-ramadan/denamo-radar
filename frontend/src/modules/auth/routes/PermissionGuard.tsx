'use client';

import type { JSX, ReactNode } from 'react';

import Text from '@/components/ui/Text';

import type { Permission } from '../enums/Permission';
import useAuthLocale from '../hooks/useAuthLocale';
import usePermission from '../hooks/usePermission';

type PermissionGuardProps = {
    permission?: Permission;
    permissions?: Permission[];
    requireAll?: boolean;
    fallback?: ReactNode;
    children: ReactNode;
};

export default function PermissionGuard({
    permission,
    permissions = [],
    requireAll = false,
    fallback,
    children,
}: PermissionGuardProps): JSX.Element {
    const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermission();
    const { t } = useAuthLocale();

    const allowed = (() => {
        if (permission) return hasPermission(permission);
        if (permissions.length === 0) return true;
        return requireAll ? hasAllPermissions(permissions) : hasAnyPermission(permissions);
    })();

    if (!allowed) {
        return (
            <>
                {fallback ?? (
                    <Text className="text-sm text-muted-foreground">{t.guard.permissionDenied}</Text>
                )}
            </>
        );
    }

    return <>{children}</>;
}
