'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import dayjs from 'dayjs';
import { Building2, Eye, Pencil, Plus, SearchX, TriangleAlert } from 'lucide-react';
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

import useFetchDepartments from '../hooks/useFetchDepartments';
import { departmentsRoutes } from '../routes/departmentsRoutes';

import type { DepartmentDialogTarget } from './DepartmentDialog';
import DepartmentDialog from './DepartmentDialog';

const columns = ['Department', 'Head of department', 'Members', 'Last updated'] as const;

export default function DepartmentsList(): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { t } = useLocale();
    const { hasPermission } = usePermission();
    const canManage = hasPermission(Permission.DEPARTMENTS_MANAGE);
    const { departments, showLoader, isError, refetch } = useFetchDepartments();
    const [search, setSearch] = useState('');
    const [target, setTarget] = useState<DepartmentDialogTarget | null>(null);
    const query = search.trim().toLowerCase();
    const visible = departments.filter(
        (department) => !query || department.name.toLowerCase().includes(query) || department.hod?.name.toLowerCase().includes(query)
    );
    const withoutHod = departments.filter((department) => !department.hod).length;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    function renderContent(): JSX.Element {
        if (showLoader) return <TableSkeleton rows={5} />;

        if (isError) {
            return (
                <StateView
                    variant="destructive"
                    icon={<TriangleAlert />}
                    title={t.pages.couldntLoadDepartments}
                    description="Something went wrong. Please try again."
                    action={
                        <Button variant="outline" onClick={() => void refetch()}>
                            Try again
                        </Button>
                    }
                />
            );
        }

        if (departments.length === 0) {
            return (
                <StateView
                    icon={<Building2 />}
                    title={t.pages.noDepartments}
                    description="Add the first department so requests can be routed to its HOD."
                    action={
                        canManage ? (
                            <Button onClick={() => setTarget({ department: null })}>
                                <Plus /> New department
                            </Button>
                        ) : undefined
                    }
                />
            );
        }

        if (visible.length === 0) {
            return (
                <StateView
                    icon={<SearchX />}
                    title={t.pages.noMatchingDepartments}
                    description="Try a different name."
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
                            {columns.map((column) => (
                                <TableHead key={column} className="h-11 py-0 text-xs font-medium tracking-wide uppercase">
                                    {column}
                                </TableHead>
                            ))}
                            <TableHead className="h-11 py-0 text-end text-xs font-medium tracking-wide uppercase">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {visible.map((department) => (
                            <TableRow key={department.id}>
                                <TableCell className="py-3 font-medium">
                                    <Link
                                        href={departmentsRoutes.pages.details(department.id)}
                                        className="hover:text-primary hover:underline"
                                    >
                                        {department.name}
                                    </Link>
                                </TableCell>
                                <TableCell className="py-3">
                                    {department.hod ? (
                                        <UserChip name={department.hod.name} />
                                    ) : (
                                        <StatusBadge tone="amber">No HOD assigned</StatusBadge>
                                    )}
                                </TableCell>
                                <TableCell className="py-3 text-muted-foreground tabular-nums">{department.memberCount}</TableCell>
                                <TableCell className="py-3 text-muted-foreground tabular-nums">
                                    {dayjs(department.updatedAt).format(appConfig.formatter.date)}
                                </TableCell>
                                <TableCell className="py-3">
                                    <div className="flex justify-end gap-2">
                                        <Link
                                            href={departmentsRoutes.pages.details(department.id)}
                                            className={buttonVariants({ variant: 'outline', size: 'sm' })}
                                        >
                                            <Eye /> View
                                        </Link>
                                        {canManage && (
                                            <Button variant="outline" size="sm" onClick={() => setTarget({ department })}>
                                                <Pencil /> Edit
                                            </Button>
                                        )}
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
                icon={Building2}
                title={t.pages.departmentsTitle}
                description="Departments decide whose requests a HOD approves. Every department should have a HOD."
                action={
                    canManage ? (
                        <Button onClick={() => setTarget({ department: null })}>
                            <Plus /> New department
                        </Button>
                    ) : undefined
                }
            />

            <section aria-label="Departments" className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                    <SearchInput value={search} onChange={setSearch} placeholder="Search by department or HOD" label="Search departments" className="max-w-sm" />
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="tabular-nums">{showLoader ? '…' : departments.length} departments</span>
                        {!showLoader && withoutHod > 0 && <StatusBadge tone="amber">{withoutHod} without a HOD</StatusBadge>}
                    </div>
                </div>
                {renderContent()}
            </section>

            <DepartmentDialog target={target} onClose={() => setTarget(null)} />
        </div>
    );
}
