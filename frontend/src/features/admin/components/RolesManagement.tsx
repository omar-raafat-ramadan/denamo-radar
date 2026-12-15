'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { CircleAlert, Loader2Icon, Lock, RotateCw, Save, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import StateView from '@/components/ui/StateView';
import StatusBadge from '@/components/ui/StatusBadge';
import TableSkeleton from '@/components/ui/TableSkeleton';
import { Permission } from '@/modules/auth/enums/Permission';
import { UserRole } from '@/modules/auth/enums/UserRole';
import usePermission from '@/modules/auth/hooks/usePermission';
import { useLocale } from '@/i18n/LocaleProvider';

import { usePermissionCatalog, useRoles, useUpdateRolePermissions } from '../hooks/useAdmin';
import type { RoleWithPermissions } from '../types/Admin';

export default function RolesManagement(): JSX.Element {
    const { t } = useLocale();
    const { hasPermission } = usePermission();
    const canManage = hasPermission(Permission.ROLES_MANAGE);

    const { roles, isLoading: isLoadingRoles, isError: isRolesError, refetch: refetchRoles } = useRoles();
    const { permissions: catalog, isLoading: isLoadingCatalog } = usePermissionCatalog();
    const updatePermissions = useUpdateRolePermissions();

    const [drafts, setDrafts] = useState<Partial<Record<UserRole, Permission[]>>>({});

    function getRolePermissions(role: RoleWithPermissions): Permission[] {
        return drafts[role.role] ?? role.permissions;
    }

    function togglePermission(role: RoleWithPermissions, key: Permission): void {
        if (!canManage || role.role === UserRole.ADMIN) return;
        const current = getRolePermissions(role);
        const next = current.includes(key) ? current.filter((p) => p !== key) : [...current, key];
        setDrafts((prev) => ({ ...prev, [role.role]: next }));
    }

    function isDirty(role: RoleWithPermissions): boolean {
        const draft = drafts[role.role];
        if (!draft) return false;
        if (draft.length !== role.permissions.length) return true;
        return draft.some((p) => !role.permissions.includes(p));
    }

    function handleSave(role: RoleWithPermissions): void {
        const next = drafts[role.role];
        if (!next) return;
        updatePermissions.mutate(
            { role: role.role, permissions: next },
            {
                onSuccess: () => {
                    setDrafts((prev) => {
                        const copy = { ...prev };
                        delete copy[role.role];
                        return copy;
                    });
                },
            }
        );
    }

    const isLoading = isLoadingRoles || isLoadingCatalog;

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.pages.rolesTitle}</h1>
                <p className="text-sm text-pretty text-muted-foreground">
                    View role responsibilities and manage runtime permission grants. Admin permissions are locked to prevent lockout.
                </p>
            </header>

            {isLoading ? (
                <TableSkeleton rows={6} />
            ) : isRolesError ? (
                <StateView
                    variant="destructive"
                    icon={<CircleAlert />}
                    title={t.pages.couldntLoadRoles}
                    description="Please try again."
                    action={
                        <Button variant="outline" onClick={refetchRoles}>
                            <RotateCw className="size-4" /> Try again
                        </Button>
                    }
                />
            ) : (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {roles.map((role) => {
                        const isLocked = role.role === UserRole.ADMIN;
                        const activePerms = getRolePermissions(role);
                        const dirty = isDirty(role);

                        return (
                            <section key={role.role} className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs">
                                <div className="flex items-start justify-between gap-3 border-b p-4">
                                    <div className="flex min-w-0 flex-col gap-0.5">
                                        <div className="flex items-center gap-2">
                                            <ShieldCheck className="size-4 text-primary" />
                                            <h2 className="text-sm font-bold">{role.label}</h2>
                                            {isLocked && (
                                                <StatusBadge tone="amber">
                                                    <span className="inline-flex items-center gap-1">
                                                        <Lock className="size-3" /> Locked
                                                    </span>
                                                </StatusBadge>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground">{role.responsibility}</p>
                                    </div>
                                    {canManage && !isLocked && dirty && (
                                        <Button
                                            size="sm"
                                            disabled={updatePermissions.isPending}
                                            onClick={() => handleSave(role)}
                                        >
                                            {updatePermissions.isPending ? (
                                                <Loader2Icon className="size-3.5 animate-spin" />
                                            ) : (
                                                <Save className="size-3.5" />
                                            )}
                                            Save
                                        </Button>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2">
                                    {catalog.map((perm) => {
                                        const checked = activePerms.includes(perm.key);
                                        return (
                                            <label
                                                key={perm.key}
                                                className="flex cursor-pointer items-start gap-2 rounded-lg border bg-background px-2.5 py-2 text-xs transition-colors hover:bg-muted/40"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    disabled={!canManage || isLocked}
                                                    onChange={() => togglePermission(role, perm.key)}
                                                    className="mt-0.5 size-3.5 rounded border-input"
                                                />
                                                <span className="flex min-w-0 flex-col">
                                                    <span className="font-mono font-medium">{perm.key}</span>
                                                    {perm.description && (
                                                        <span className="text-[11px] text-muted-foreground">{perm.description}</span>
                                                    )}
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </section>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
