'use client';

import type { JSX } from 'react';
import { useRef, useState } from 'react';

import { CircleAlert, FileSearch, Inbox, Plus, RotateCw, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import type { FilterChip } from '@/components/ui/FilterChips';
import FilterChips from '@/components/ui/FilterChips';
import FilterSelect from '@/components/ui/FilterSelect';
import SearchInput from '@/components/ui/SearchInput';
import SegmentedControl from '@/components/ui/SegmentedControl';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/Sheet';
import StateView from '@/components/ui/StateView';
import TablePagination from '@/components/ui/TablePagination';
import TableSkeleton from '@/components/ui/TableSkeleton';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';
import useFilters from '@/core/filters/hooks/useFilters';
import useNavigation from '@/core/navigation/hooks/useNavigation';
import { useGearModules } from '@/features/master-data/hooks/useMasterData';
import { useLocale } from '@/i18n/LocaleProvider';
import { Permission } from '@/modules/auth/enums/Permission';
import usePermission from '@/modules/auth/hooks/usePermission';

import { filterParams } from '../constants/filterParams';
import { perPageOptions, requestStatusOptions, requestTypeOptions } from '../constants/requestOptions';
import useFetchDashboard from '../hooks/useFetchDashboard';
import useFetchRequests from '../hooks/useFetchRequests';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { RequestStatus, RequestType } from '../types/Request';
import type { RequestScope } from '../types/RequestsResponse';

import RequestsMobileList from './RequestsMobileList';
import RequestsTable from './RequestsTable';

type FilterName = keyof typeof filterParams;

const clearableFilters: FilterName[] = ['search', 'type', 'status', 'gearModuleId'];

export default function MyRequests(): JSX.Element {
    const { t } = useLocale();
    const filters = useFilters({ schema: filterParams });
    const { updateQueryParams } = useNavigation();
    const { hasPermission } = usePermission();
    const { gearModules } = useGearModules(false);
    const { effectiveScope, requests, meta, showLoader, isError, error, refetch } = useFetchRequests();
    const { stats } = useFetchDashboard(effectiveScope);

    const canCreate = hasPermission(Permission.REQUESTS_CREATE);
    const canReadOwn = hasPermission(Permission.REQUESTS_READ_OWN);
    const canReadDepartment = hasPermission(Permission.REQUESTS_READ_DEPARTMENT);
    const canReadAll = hasPermission(Permission.REQUESTS_READ_ALL);

    const typeOptions = (Object.keys(requestTypeOptions) as RequestType[]).map((value) => ({
        value,
        label: t.types[value].label,
    }));
    const statusOptions = (Object.keys(requestStatusOptions) as RequestStatus[]).map((value) => ({
        value,
        label: t.statuses[value] ?? requestStatusOptions[value].label,
    }));

    const scopeOptions: { value: RequestScope; label: string }[] = [
        ...(canReadOwn ? [{ value: 'mine' as const, label: t.requests.scopeMine }] : []),
        ...(canReadDepartment ? [{ value: 'department' as const, label: t.requests.scopeDepartment }] : []),
        ...(canReadAll ? [{ value: 'all' as const, label: t.requests.scopeAll }] : []),
    ];

    const [searchInput, setSearchInput] = useState(filters.get('search') ?? '');
    const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const type = filters.get('type') as RequestType | null;
    const status = filters.get('status') as RequestStatus | null;
    const gearModuleId = filters.get('gearModuleId') as string | null;

    const moduleOptions = gearModules.map((m) => ({ value: m.id, label: m.name }));
    const selectedModuleName = gearModules.find((m) => m.id === gearModuleId)?.name;

    const chips: FilterChip[] = [
        ...(type ? [{ id: 'type', label: `Type: ${requestTypeOptions[type]?.label ?? type}` }] : []),
        ...(status ? [{ id: 'status', label: `Status: ${requestStatusOptions[status]?.label ?? status}` }] : []),
        ...(gearModuleId ? [{ id: 'gearModuleId', label: `Module: ${selectedModuleName ?? gearModuleId}` }] : []),
    ];
    const hasFilters = chips.length > 0 || Boolean(filters.get('search'));

    function updateFilters(updates: Partial<Record<FilterName, string | null>>, shouldResetPage = true): void {
        const query: Record<string, string> = {};
        (Object.keys(updates) as FilterName[]).forEach((name) => {
            const value = updates[name];
            const { defaultValue } = filterParams[name];
            query[filters.ui[name].key] = value == null || value === String(defaultValue) ? '' : value;
        });
        if (shouldResetPage) query[filters.ui.page.key] = '';
        updateQueryParams(query);
    }

    function handleSearchChange(value: string): void {
        setSearchInput(value);
        if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
        searchTimeoutRef.current = setTimeout(
            () => updateFilters({ search: value.trim() || null }),
            appConfig.filter.defaultSearchDebounceTime
        );
    }

    function handleClearAll(): void {
        setSearchInput('');
        updateFilters(Object.fromEntries(clearableFilters.map((name) => [name, null])));
    }

    const filterControls = (
        <>
            <FilterSelect
                label={t.requests.type}
                allLabel={t.requests.allTypes}
                value={type}
                options={typeOptions}
                onChange={(value) => updateFilters({ type: value })}
            />
            <FilterSelect
                label={t.requests.status}
                allLabel={t.requests.allStatuses}
                value={status}
                options={statusOptions}
                onChange={(value) => updateFilters({ status: value })}
            />
            <FilterSelect
                label={t.requests.gearModule}
                allLabel={t.requests.allModules}
                value={gearModuleId}
                options={moduleOptions}
                onChange={(value) => updateFilters({ gearModuleId: value })}
            />
        </>
    );

    function renderContent(): JSX.Element {
        if (showLoader) return <TableSkeleton rows={5} />;

        if (isError) {
            return (
                <StateView
                    variant="destructive"
                    icon={<CircleAlert />}
                    title="Couldn't load requests"
                    description={error?.message ?? 'Something went wrong while loading requests. Please try again.'}
                    action={
                        <Button variant="outline" onClick={refetch}>
                            <RotateCw /> {t.common.tryAgain}
                        </Button>
                    }
                />
            );
        }

        if (requests.length === 0) {
            return hasFilters ? (
                <StateView
                    icon={<FileSearch />}
                    title={t.requests.noMatchingTitle}
                    description={t.requests.noMatchingDesc}
                    action={
                        <Button variant="outline" onClick={handleClearAll}>
                            {t.common.clearFilters}
                        </Button>
                    }
                />
            ) : (
                <StateView
                    icon={<Inbox />}
                    title={t.requests.noRequestsTitle}
                    description={t.requests.noRequestsDesc}
                    action={
                        canCreate ? (
                            <Link href={requestsRoutes.pages.create()} className={buttonVariants()}>
                                <Plus /> {t.common.newRequest}
                            </Link>
                        ) : undefined
                    }
                />
            );
        }

        return (
            <>
                <div className="hidden @4xl:block">
                    <RequestsTable requests={requests} />
                </div>
                <div className="@4xl:hidden">
                    <RequestsMobileList requests={requests} />
                </div>
            </>
        );
    }

    const headingTitle =
        effectiveScope === 'department'
            ? t.requests.departmentRequestsTitle
            : effectiveScope === 'all'
              ? t.requests.allRequestsTitle
              : t.requests.myRequestsTitle;
    const headingDescription =
        effectiveScope === 'department'
            ? t.requests.departmentRequestsDesc
            : effectiveScope === 'all'
              ? t.requests.allRequestsDesc
              : t.requests.myRequestsDesc;

    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex min-w-0 flex-col gap-1">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{headingTitle}</h1>
                    <p className="text-sm text-pretty text-muted-foreground">{headingDescription}</p>
                </div>
                {canCreate && (
                    <Link href={requestsRoutes.pages.create()} className={cn(buttonVariants({ size: 'lg' }), 'w-full shadow-sm sm:w-auto')}>
                        <Plus /> {t.common.newRequest}
                    </Link>
                )}
            </header>

            {stats && (
                <section aria-label="Request summary" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-xl border bg-card p-4 shadow-xs">
                        <p className="text-xs font-medium text-muted-foreground">{t.requests.totalRequests}</p>
                        <p className="mt-1 text-2xl font-bold tabular-nums">{stats.total}</p>
                    </div>
                    <div className="rounded-xl border bg-card p-4 shadow-xs">
                        <p className="text-xs font-medium text-muted-foreground">{t.requests.defects}</p>
                        <p className="mt-1 text-2xl font-bold tabular-nums">
                            {stats.byType.find((item) => item.type === 'DEFECT')?.count ?? 0}
                        </p>
                    </div>
                    <div className="rounded-xl border bg-card p-4 shadow-xs">
                        <p className="text-xs font-medium text-muted-foreground">{t.requests.features}</p>
                        <p className="mt-1 text-2xl font-bold tabular-nums">
                            {stats.byType.find((item) => item.type === 'FEATURE')?.count ?? 0}
                        </p>
                    </div>
                    <div className="rounded-xl border bg-card p-4 shadow-xs">
                        <p className="text-xs font-medium text-muted-foreground">
                            {effectiveScope === 'department' ? t.requests.pendingHodApproval : t.requests.inProgress}
                        </p>
                        <p className="mt-1 text-2xl font-bold tabular-nums">
                            {effectiveScope === 'department'
                                ? (stats.pendingApprovalsCount ??
                                  stats.byStatus.find((s) => s.status === 'PENDING_HOD_APPROVAL')?.count ??
                                  0)
                                : (stats.byStatus.find((s) => s.status === 'IN_PROGRESS')?.count ?? 0)}
                        </p>
                    </div>
                </section>
            )}

            <section aria-label="Requests list" className="@container min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-col gap-3 border-b p-4">
                    <div className="flex flex-col gap-3 @2xl:flex-row @2xl:items-center">
                        {scopeOptions.length > 1 && (
                            <SegmentedControl
                                className="w-full sm:w-fit"
                                label="Request scope"
                                value={effectiveScope}
                                options={scopeOptions}
                                onChange={(value) => updateFilters({ scope: value })}
                            />
                        )}
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                            <SearchInput
                                value={searchInput}
                                onChange={handleSearchChange}
                                placeholder={t.requests.searchPlaceholder}
                                label="Search requests"
                            />
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="outline" className="shrink-0 @5xl:hidden" aria-label={t.common.filters}>
                                        <SlidersHorizontal />
                                        <span className="hidden sm:inline">{t.common.filters}</span>
                                        {chips.length > 0 && (
                                            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                                                {chips.length}
                                            </span>
                                        )}
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="bottom" className="max-h-[85dvh] rounded-t-2xl">
                                    <SheetHeader>
                                        <SheetTitle>{t.common.filters}</SheetTitle>
                                        <SheetDescription>Narrow the list by type, status, or Gear module.</SheetDescription>
                                    </SheetHeader>
                                    <div className="grid grid-cols-1 gap-3 overflow-y-auto px-4 sm:grid-cols-2">{filterControls}</div>
                                    <SheetFooter className="flex-row">
                                        <Button variant="outline" className="flex-1" onClick={handleClearAll}>
                                            {t.common.reset}
                                        </Button>
                                        <SheetClose asChild>
                                            <Button className="flex-1">{t.common.showResults}</Button>
                                        </SheetClose>
                                    </SheetFooter>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                    <div className="hidden grid-cols-3 gap-2 @5xl:grid">{filterControls}</div>
                    <FilterChips chips={chips} onRemove={(id) => updateFilters({ [id]: null })} onClearAll={handleClearAll} />
                </div>

                {renderContent()}

                {!showLoader && !isError && meta && meta.total > 0 && (
                    <TablePagination
                        meta={meta}
                        perPageOptions={perPageOptions}
                        onPageChange={(page) => updateFilters({ page: String(page) }, false)}
                        onPerPageChange={(perPage) => updateFilters({ perPage: String(perPage) })}
                    />
                )}
            </section>
        </div>
    );
}
