'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import dayjs from 'dayjs';
import {
    ArrowLeft,
    Building2,
    Calendar,
    CircleAlert,
    FileQuestion,
    FileText,
    Pencil,
    RotateCw,
    SearchX,
    UserCheck,
    Users,
} from 'lucide-react';
import Link from 'next/link';

import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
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
import { appConfig } from '@/config/appConfig';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import useFetchDepartmentDetails from '../hooks/useFetchDepartmentDetails';
import { departmentsRoutes } from '../routes/departmentsRoutes';

import type { DepartmentDialogTarget } from './DepartmentDialog';
import DepartmentDialog from './DepartmentDialog';

const memberColumns = ['Member', 'Email', 'Role', 'Status', 'Joined'] as const;

function formatRole(role: string): string {
    return role
        .toLowerCase()
        .split('_')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}

export default function DepartmentDetailsView({ id }: { id: string }): JSX.Element {
    const { t } = useLocale();
    const { hasPermission } = usePermission();
    const canManage = hasPermission(Permission.DEPARTMENTS_MANAGE);
    const { department, showLoader, isNotFound, isError, refetch } = useFetchDepartmentDetails(id);
    const [search, setSearch] = useState('');
    const [target, setTarget] = useState<DepartmentDialogTarget | null>(null);

    if (showLoader) {
        return (
            <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
                <div className="h-9 w-40 animate-pulse rounded-md bg-muted" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="h-28 animate-pulse rounded-xl border bg-card" />
                    ))}
                </div>
                <section className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                    <TableSkeleton rows={4} />
                </section>
            </div>
        );
    }

    if (isNotFound) {
        return (
            <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
                <StateView
                    icon={<FileQuestion />}
                    title={t.pages.departmentNotFound}
                    description="It may have been removed, or you may not have permission to view it."
                    action={
                        <Link href={departmentsRoutes.pages.list()} className={buttonVariants({ variant: 'outline' })}>
                            <ArrowLeft className="size-4" /> Back to departments
                        </Link>
                    }
                    className="rounded-xl border bg-card py-20"
                />
            </div>
        );
    }

    if (isError || !department) {
        return (
            <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
                <StateView
                    variant="destructive"
                    icon={<CircleAlert />}
                    title={t.pages.couldntLoadDepartment}
                    description="Something went wrong while fetching this department."
                    action={
                        <Button variant="outline" onClick={() => void refetch()}>
                            <RotateCw className="size-4" /> Try again
                        </Button>
                    }
                    className="rounded-xl border bg-card py-20"
                />
            </div>
        );
    }

    const query = search.trim().toLowerCase();
    const visibleMembers = department.members.filter(
        (member) =>
            !query ||
            (member.name?.toLowerCase().includes(query) ?? false) ||
            member.email.toLowerCase().includes(query) ||
            formatRole(member.role).toLowerCase().includes(query)
    );

    function renderMembersContent(): JSX.Element {
        if (department!.members.length === 0) {
            return (
                <StateView
                    icon={<Users />}
                    title={t.pages.noMembers}
                    description="Users assigned to this department will appear here."
                />
            );
        }

        if (visibleMembers.length === 0) {
            return (
                <StateView
                    icon={<SearchX />}
                    title={t.pages.noMatchingMembers}
                    description="Try searching by a different name, email, or role."
                    action={
                        <Button variant="outline" onClick={() => setSearch('')}>
                            Clear search
                        </Button>
                    }
                />
            );
        }

        return (
            <div className="overflow-x-auto">
                <TableRoot className="min-w-[760px]">
                    <TableHeader className="bg-muted/40">
                        <TableRow className="hover:bg-transparent">
                            {memberColumns.map((column) => (
                                <TableHead key={column} className="h-11 py-0 text-xs font-medium tracking-wide uppercase">
                                    {column}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {visibleMembers.map((member) => (
                            <TableRow key={member.id}>
                                <TableCell className="py-3 font-medium">
                                    <UserChip name={member.name || member.email} />
                                </TableCell>
                                <TableCell className="py-3 text-muted-foreground">{member.email}</TableCell>
                                <TableCell className="py-3">
                                    <StatusBadge tone="neutral">{formatRole(member.role)}</StatusBadge>
                                </TableCell>
                                <TableCell className="py-3">
                                    {member.isActive ? (
                                        <StatusBadge tone="green">Active</StatusBadge>
                                    ) : (
                                        <StatusBadge tone="red">Inactive</StatusBadge>
                                    )}
                                </TableCell>
                                <TableCell className="py-3 text-muted-foreground tabular-nums">
                                    {dayjs(member.createdAt).format(appConfig.formatter.date)}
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
            <div className="flex flex-col gap-4">
                <div>
                    <Link href={departmentsRoutes.pages.list()} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                        <ArrowLeft className="size-4" /> Back to departments
                    </Link>
                </div>

                <PageHeader
                    icon={Building2}
                    title={department.name}
                    description="Department overview, assigned Head of Department, and active members."
                    action={
                        canManage ? (
                            <Button onClick={() => setTarget({ department })}>
                                <Pencil /> Edit department
                            </Button>
                        ) : undefined
                    }
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-2 rounded-xl border bg-card p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        <UserCheck className="size-4" />
                        <span>Head of department</span>
                    </div>
                    {department.hod ? (
                        <div className="flex flex-col gap-1">
                            <UserChip name={department.hod.name} />
                            <span className="truncate text-xs text-muted-foreground">{department.hod.email}</span>
                        </div>
                    ) : (
                        <div className="pt-1">
                            <StatusBadge tone="amber">No HOD assigned</StatusBadge>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-2 rounded-xl border bg-card p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        <Users className="size-4" />
                        <span>Members</span>
                    </div>
                    <p className="text-2xl font-semibold tabular-nums">{department.memberCount}</p>
                    <span className="text-xs text-muted-foreground">Users assigned to this department</span>
                </div>

                <div className="flex flex-col gap-2 rounded-xl border bg-card p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        <FileText className="size-4" />
                        <span>Requests</span>
                    </div>
                    <p className="text-2xl font-semibold tabular-nums">{department.requestCount}</p>
                    <span className="text-xs text-muted-foreground">Total requests submitted</span>
                </div>

                <div className="flex flex-col gap-2 rounded-xl border bg-card p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        <Calendar className="size-4" />
                        <span>Last updated</span>
                    </div>
                    <p className="text-2xl font-semibold tabular-nums">
                        {dayjs(department.updatedAt).format(appConfig.formatter.date)}
                    </p>
                    <span className="text-xs text-muted-foreground">
                        Created {dayjs(department.createdAt).format(appConfig.formatter.date)}
                    </span>
                </div>
            </div>

            <section aria-label="Department members" className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        placeholder="Search members by name, email, or role"
                        label="Search department members"
                        className="max-w-sm"
                    />
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="tabular-nums">
                            {department.members.length} {department.members.length === 1 ? 'member' : 'members'}
                        </span>
                    </div>
                </div>
                {renderMembersContent()}
            </section>

            <DepartmentDialog target={target} onClose={() => setTarget(null)} />
        </div>
    );
}
