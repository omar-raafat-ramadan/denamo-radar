'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Pencil, SearchX, TriangleAlert, Users } from 'lucide-react';

import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import FilterSelect from '@/components/ui/FilterSelect';
import SearchInput from '@/components/ui/SearchInput';
import StateView from '@/components/ui/StateView';
import StatusBadge from '@/components/ui/StatusBadge';
import TableBody from '@/components/ui/Table/components/TableBody';
import TableCell from '@/components/ui/Table/components/TableCell';
import TableHead from '@/components/ui/Table/components/TableHead';
import TableHeader from '@/components/ui/Table/components/TableHeader';
import TableRoot from '@/components/ui/Table/components/TableRoot';
import TableRow from '@/components/ui/Table/components/TableRow';
import TableSkeleton from '@/components/ui/TableSkeleton';
import UserChip from '@/components/ui/UserChip';
import useFetchDepartments from '@/features/departments/hooks/useFetchDepartments';
import { useLocale } from '@/i18n/LocaleProvider';

import type { UserStatusFilter } from '../constants/userOptions';
import { userRoleOptions, userRoles, userStatusOptions } from '../constants/userOptions';
import useFetchUsers from '../hooks/useFetchUsers';
import type { UserListItem, UserRole } from '../types/User';

import UserDialog from './UserDialog';
import UserStatusButton from './UserStatusButton';

const columns = ['User', 'Role', 'Department', 'Head of department', 'Status'] as const;
const roleFilterOptions = userRoles.map((role) => ({ value: role, label: userRoleOptions[role].label }));

export default function UsersList(): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { t } = useLocale();
    const { users, showLoader, isError, refetch } = useFetchUsers();
    const { departments } = useFetchDepartments();
    const [search, setSearch] = useState('');
    const [departmentId, setDepartmentId] = useState<string | null>(null);
    const [role, setRole] = useState<UserRole | null>(null);
    const [status, setStatus] = useState<UserStatusFilter | null>(null);
    const [editing, setEditing] = useState<UserListItem | null>(null);
    const query = search.trim().toLowerCase();
    const hasFilters = Boolean(query || departmentId || role || status);
    const visible = users.filter(
        (user) =>
            (!query || user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)) &&
            (!departmentId || user.departmentId === departmentId) &&
            (!role || user.role === role) &&
            (!status || user.isActive === (status === 'active'))
    );
    const departmentFilterOptions = departments.map((department) => ({ value: department.id, label: department.name }));

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function clearFilters(): void {
        setSearch('');
        setDepartmentId(null);
        setRole(null);
        setStatus(null);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    function renderContent(): JSX.Element {
        if (showLoader) return <TableSkeleton rows={6} />;

        if (isError) {
            return (
                <StateView
                    variant="destructive"
                    icon={<TriangleAlert />}
                    title={t.pages.couldntLoadUsers}
                    description="Something went wrong. Please try again."
                    action={
                        <Button variant="outline" onClick={() => void refetch()}>
                            Try again
                        </Button>
                    }
                />
            );
        }

        if (visible.length === 0) {
            return (
                <StateView
                    icon={hasFilters ? <SearchX /> : <Users />}
                    title={hasFilters ? 'No matching users' : 'No users yet'}
                    description={hasFilters ? 'Try different search terms or filters.' : 'Users appear here once they sign in.'}
                    action={
                        hasFilters ? (
                            <Button variant="outline" onClick={clearFilters}>
                                Clear filters
                            </Button>
                        ) : undefined
                    }
                />
            );
        }

        return (
            <div className="overflow-x-auto">
                <TableRoot className="min-w-[1000px]">
                    <TableHeader className="bg-muted/40">
                        <TableRow className="hover:bg-transparent">
                            {columns.map((column) => (
                                <TableHead key={column} className="h-11 py-0 text-xs font-medium tracking-wide uppercase">
                                    {column}
                                </TableHead>
                            ))}
                            <TableHead className="h-11 py-0 text-end text-xs font-medium tracking-wide uppercase">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {visible.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="py-3">
                                    <div className="flex flex-col gap-0.5">
                                        <UserChip name={user.name} />
                                        <span className="ps-9 text-xs text-muted-foreground">{user.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="py-3">
                                    <StatusBadge tone={userRoleOptions[user.role].tone} hasDot={false}>
                                        {userRoleOptions[user.role].label}
                                    </StatusBadge>
                                </TableCell>
                                <TableCell className="py-3 text-muted-foreground">{user.department.name}</TableCell>
                                <TableCell className="py-3">
                                    {user.headOf.length > 0 ? (
                                        <div className="flex flex-wrap gap-1.5">
                                            {user.headOf.map((department) => (
                                                <StatusBadge key={department.id} tone="blue" hasDot={false}>
                                                    {department.name}
                                                </StatusBadge>
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="text-muted-foreground">—</span>
                                    )}
                                </TableCell>
                                <TableCell className="py-3">
                                    <StatusBadge tone={user.isActive ? 'green' : 'neutral'}>{user.isActive ? 'Active' : 'Inactive'}</StatusBadge>
                                </TableCell>
                                <TableCell className="py-3">
                                    <div className="flex items-center justify-end gap-2">
                                        <Button variant="outline" size="sm" onClick={() => setEditing(user)}>
                                            <Pencil /> Edit
                                        </Button>
                                        <UserStatusButton user={user} />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </TableRoot>
            </div>
        );
    }

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <PageHeader
                icon={Users}
                title={t.pages.usersTitle}
                description="Manage roles and departments, and choose which users are the head of each department."
            />

            <section aria-label="Users" className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-col gap-3 border-b px-4 py-3 lg:flex-row lg:items-center">
                    <SearchInput value={search} onChange={setSearch} placeholder="Search by name or email" label="Search users" className="lg:max-w-sm" />
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:w-[720px]">
                        <FilterSelect label="Department" value={departmentId} options={departmentFilterOptions} onChange={setDepartmentId} allLabel="All departments" />
                        <FilterSelect label="Role" value={role} options={roleFilterOptions} onChange={setRole} allLabel="All roles" />
                        <FilterSelect label="Status" value={status} options={userStatusOptions} onChange={setStatus} allLabel="All statuses" />
                    </div>
                </div>
                {renderContent()}
                {!showLoader && !isError && (
                    <p className="border-t bg-muted/30 px-4 py-2 text-xs text-muted-foreground tabular-nums">
                        Showing {visible.length} of {users.length} users
                    </p>
                )}
            </section>

            <UserDialog user={editing} onClose={() => setEditing(null)} />
        </div>
    );
}
