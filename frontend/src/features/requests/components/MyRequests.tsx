'use client';

import type { JSX } from 'react';
import { useRef, useState } from 'react';

import dayjs from 'dayjs';
import { CircleAlert, FileSearch, Inbox, Plus, RotateCw, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/Button/variants/buttonVariants';
import type { DateRangeValue } from '@/components/ui/DateRangePicker';
import DateRangePicker, { formatDateRange } from '@/components/ui/DateRangePicker';
import type { FilterChip } from '@/components/ui/FilterChips';
import FilterChips from '@/components/ui/FilterChips';
import FilterSelect from '@/components/ui/FilterSelect';
import SearchInput from '@/components/ui/SearchInput';
import SegmentedControl from '@/components/ui/SegmentedControl';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/Sheet';
import StatCard from '@/components/ui/StatCard';
import StateView from '@/components/ui/StateView';
import TablePagination from '@/components/ui/TablePagination';
import TableSkeleton from '@/components/ui/TableSkeleton';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';
import useFilters from '@/core/filters/hooks/useFilters';
import useNavigation from '@/core/navigation/hooks/useNavigation';

import { filterParams } from '../constants/filterParams';
import { currentUser } from '../constants/mockRequests';
import {
    businessImpactOptions,
    gearModuleOptions,
    perPageOptions,
    requestScopeOptions,
    requestStatusOptions,
    requestTypeOptions,
    statusGroupOptions,
    toFilterOptions,
} from '../constants/requestOptions';
import useFetchRequests from '../hooks/useFetchRequests';
import { requestsRoutes } from '../routes/requestsRoutes';
import type { BusinessImpact, GearModule, RequestStatus, RequestType } from '../types/Request';
import type { RequestScope, StatusGroup } from '../types/RequestsResponse';

import RequestsMobileList from './RequestsMobileList';
import RequestsTable from './RequestsTable';

type FilterName = keyof typeof filterParams;

const typeOptions = toFilterOptions(requestTypeOptions);
const statusOptions = toFilterOptions(requestStatusOptions);
const moduleOptions = toFilterOptions(gearModuleOptions);
const impactOptions = toFilterOptions(businessImpactOptions);
const statusGroups = Object.keys(statusGroupOptions) as StatusGroup[];
const clearableFilters: FilterName[] = ['search', 'type', 'status', 'gearModule', 'businessImpact', 'statusGroup', 'createdFrom', 'createdTo'];

export default function MyRequests(): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const filters = useFilters({ schema: filterParams });
    const { updateQueryParams } = useNavigation();
    const { requests, meta, summary, showLoader, isError, error, refetch } = useFetchRequests();

    const [searchInput, setSearchInput] = useState(filters.get('search') ?? '');
    const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const scope = (filters.get('scope') ?? 'mine') as RequestScope;
    const statusGroup = (filters.get('statusGroup') ?? 'all') as StatusGroup;
    const type = filters.get('type') as RequestType | null;
    const status = filters.get('status') as RequestStatus | null;
    const gearModule = filters.get('gearModule') as GearModule | null;
    const businessImpact = filters.get('businessImpact') as BusinessImpact | null;
    const createdFrom = filters.get('createdFrom');
    const createdTo = filters.get('createdTo');
    const createdDate: DateRangeValue | null =
        createdFrom || createdTo
            ? { from: createdFrom ? dayjs(createdFrom).toDate() : undefined, to: createdTo ? dayjs(createdTo).toDate() : undefined }
            : null;

    const chips: FilterChip[] = [
        ...(statusGroup !== 'all' ? [{ id: 'statusGroup', label: statusGroupOptions[statusGroup].label }] : []),
        ...(type ? [{ id: 'type', label: `Type: ${requestTypeOptions[type].label}` }] : []),
        ...(status ? [{ id: 'status', label: `Status: ${requestStatusOptions[status].label}` }] : []),
        ...(gearModule ? [{ id: 'gearModule', label: `Module: ${gearModuleOptions[gearModule].label}` }] : []),
        ...(businessImpact ? [{ id: 'businessImpact', label: `Impact: ${businessImpactOptions[businessImpact].label}` }] : []),
        ...(createdDate ? [{ id: 'createdDate', label: `Created: ${formatDateRange(createdDate)}` }] : []),
    ];
    const sheetFilterCount = chips.filter((chip) => chip.id !== 'statusGroup').length;
    const hasFilters = chips.length > 0 || Boolean(filters.get('search'));

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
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
        searchTimeoutRef.current = setTimeout(() => updateFilters({ search: value.trim() || null }), appConfig.filter.defaultSearchDebounceTime);
    }

    function handleDateChange(range: DateRangeValue | null): void {
        updateFilters({
            createdFrom: range?.from ? dayjs(range.from).format('YYYY-MM-DD') : null,
            createdTo: range?.to ? dayjs(range.to).format('YYYY-MM-DD') : null,
        });
    }

    function handleRemoveChip(id: string): void {
        if (id === 'createdDate') handleDateChange(null);
        else updateFilters({ [id]: null });
    }

    function handleClearAll(): void {
        setSearchInput('');
        updateFilters(Object.fromEntries(clearableFilters.map((name) => [name, null])));
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Mini Components UI
    // ----------------------------------------------------------------------------------------------------
    const filterControls = (
        <>
            <FilterSelect label="Type" allLabel="All types" value={type} options={typeOptions} onChange={(value) => updateFilters({ type: value })} />
            <FilterSelect
                label="Status"
                allLabel="All statuses"
                value={status}
                options={statusOptions}
                onChange={(value) => updateFilters({ status: value })}
            />
            <FilterSelect
                label="Gear module"
                allLabel="All modules"
                value={gearModule}
                options={moduleOptions}
                onChange={(value) => updateFilters({ gearModule: value })}
            />
            <FilterSelect
                label="Business impact"
                allLabel="Any impact"
                value={businessImpact}
                options={impactOptions}
                onChange={(value) => updateFilters({ businessImpact: value })}
            />
            <DateRangePicker label="Created date" value={createdDate} onChange={handleDateChange} maxDate={new Date()} />
        </>
    );

    function renderContent(): JSX.Element {
        if (showLoader) return <TableSkeleton rows={perPageOptions[0] / 2} />;

        if (isError) {
            return (
                <StateView
                    variant="destructive"
                    icon={<CircleAlert />}
                    title="Couldn't load requests"
                    description={error?.message ?? 'Something went wrong while loading your requests. Please try again.'}
                    action={
                        <Button variant="outline" onClick={refetch}>
                            <RotateCw /> Try again
                        </Button>
                    }
                />
            );
        }

        if (requests.length === 0) {
            return hasFilters ? (
                <StateView
                    icon={<FileSearch />}
                    title="No matching requests"
                    description="Nothing matches your search and filters. Try different keywords or clear the filters."
                    action={
                        <Button variant="outline" onClick={handleClearAll}>
                            Clear filters
                        </Button>
                    }
                />
            ) : (
                <StateView
                    icon={<Inbox />}
                    title="No requests yet"
                    description="Raise a defect or ask for an enhancement and track it here."
                    action={
                        <Link href={requestsRoutes.pages.create()} className={buttonVariants()}>
                            <Plus /> New Request
                        </Link>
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

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex min-w-0 flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{scope === 'team' ? 'Team Requests' : 'My Requests'}</h1>
                    <p className="text-sm text-pretty text-muted-foreground">
                        {scope === 'team' ? "Monitor and follow up on your team's requests." : 'Manage and track your requests.'}
                    </p>
                </div>
                <Link href={requestsRoutes.pages.create()} className={cn(buttonVariants({ size: 'lg' }), 'w-full shadow-sm sm:w-auto')}>
                    <Plus /> New Request
                </Link>
            </header>

            <section aria-label="Requests summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
                {statusGroups.map((group) => {
                    const { label, hint, icon, tone } = statusGroupOptions[group];
                    const count = summary?.[group];
                    const share = summary && summary.all > 0 && group !== 'all' ? `${Math.round(((count ?? 0) / summary.all) * 100)}%` : undefined;
                    return (
                        <StatCard
                            key={group}
                            label={label}
                            value={showLoader ? undefined : (count ?? 0)}
                            icon={icon}
                            tone={tone}
                            hint={hint}
                            meta={share}
                            isActive={statusGroup === group}
                            onClick={() => updateFilters({ statusGroup: statusGroup === group ? null : group })}
                        />
                    );
                })}
            </section>

            <section aria-label="Requests list" className="@container min-w-0 overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex flex-col gap-3 border-b p-4">
                    <div className="flex flex-col gap-3 @2xl:flex-row @2xl:items-center">
                        {currentUser.isHod && (
                            <SegmentedControl
                                className="w-full sm:w-fit"
                                label="Request scope"
                                value={scope}
                                options={requestScopeOptions}
                                onChange={(value) => updateFilters({ scope: value })}
                            />
                        )}
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                            <SearchInput
                                value={searchInput}
                                onChange={handleSearchChange}
                                placeholder="Search by tracking ID or title…"
                                label="Search requests"
                            />
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="outline" className="shrink-0 @5xl:hidden" aria-label="Open filters">
                                        <SlidersHorizontal />
                                        <span className="hidden sm:inline">Filters</span>
                                        {sheetFilterCount > 0 && (
                                            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                                                {sheetFilterCount}
                                            </span>
                                        )}
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="bottom" className="max-h-[85dvh] rounded-t-2xl">
                                    <SheetHeader>
                                        <SheetTitle>Filter requests</SheetTitle>
                                        <SheetDescription>Narrow the list by type, status, module, impact or created date.</SheetDescription>
                                    </SheetHeader>
                                    <div className="grid grid-cols-1 gap-3 overflow-y-auto px-4 sm:grid-cols-2">{filterControls}</div>
                                    <SheetFooter className="flex-row">
                                        <Button variant="outline" className="flex-1" onClick={handleClearAll}>
                                            Reset
                                        </Button>
                                        <SheetClose asChild>
                                            <Button className="flex-1">Show results</Button>
                                        </SheetClose>
                                    </SheetFooter>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                    <div className="hidden grid-cols-5 gap-2 @5xl:grid">{filterControls}</div>
                    <FilterChips chips={chips} onRemove={handleRemoveChip} onClearAll={handleClearAll} />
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
