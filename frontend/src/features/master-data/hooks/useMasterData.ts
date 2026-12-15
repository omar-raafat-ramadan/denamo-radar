'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import useGet from '@/core/http/hooks/useGet';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';

import { masterDataRoutes } from '../routes/masterDataRoutes';
import type {
    AffectedDepartmentMetadata,
    BusinessImpactsResponse,
    CreateGearModuleBody,
    CreateReasonBody,
    GearModuleItem,
    ReasonItem,
    ReasonType,
    ReasonTypeMetadata,
    UpdateGearModuleBody,
    UpdateReasonBody,
} from '../types/MasterData';

export const masterDataQueryKeys = {
    gearModules: (includeInactive = false) => ['master-data', 'gear-modules', includeInactive ? 'all' : 'active'] as const,
    reasons: (params?: { type?: ReasonType; includeInactive?: boolean }) =>
        ['master-data', 'reasons', JSON.stringify(params ?? {})] as const,
    businessImpacts: ['master-data', 'business-impacts'] as const,
    affectedDepartments: ['master-data', 'affected-departments'] as const,
    reasonTypes: ['master-data', 'reason-types'] as const,
};

export function useGearModules(includeInactive = false, enabled = true) {
    const query = useGet<GearModuleItem[]>(masterDataRoutes.api.gearModules(), {
        keys: [...masterDataQueryKeys.gearModules(includeInactive)],
        queryParams: includeInactive ? { includeInactive: true } : undefined,
        enabled,
        staleTime: 60_000,
    });

    return {
        ...query,
        gearModules: query.response ?? [],
    };
}

export function useReasons(params: { type?: ReasonType; includeInactive?: boolean } = {}, enabled = true) {
    const query = useGet<ReasonItem[]>(masterDataRoutes.api.reasons(), {
        keys: [...masterDataQueryKeys.reasons(params)],
        queryParams: {
            ...(params.type ? { type: params.type } : {}),
            ...(params.includeInactive ? { includeInactive: true } : {}),
        },
        enabled,
        staleTime: 60_000,
    });

    return {
        ...query,
        reasons: query.response ?? [],
    };
}

export function useBusinessImpacts(enabled = true) {
    const query = useGet<BusinessImpactsResponse>(masterDataRoutes.api.businessImpacts(), {
        keys: [...masterDataQueryKeys.businessImpacts],
        enabled,
        staleTime: 5 * 60_000,
    });

    return {
        ...query,
        businessImpacts: query.response?.businessImpacts ?? [],
        technicalSeverities: query.response?.technicalSeverities ?? [],
    };
}

export function useAffectedDepartments(enabled = true) {
    const query = useGet<AffectedDepartmentMetadata[]>(masterDataRoutes.api.affectedDepartments(), {
        keys: [...masterDataQueryKeys.affectedDepartments],
        enabled,
        staleTime: 5 * 60_000,
    });

    return {
        ...query,
        affectedDepartments: query.response ?? [],
    };
}

export function useReasonTypes(enabled = true) {
    const query = useGet<ReasonTypeMetadata[]>(masterDataRoutes.api.reasonTypes(), {
        keys: [...masterDataQueryKeys.reasonTypes],
        enabled,
        staleTime: 5 * 60_000,
    });

    return {
        ...query,
        reasonTypes: query.response ?? [],
    };
}

export function useCreateGearModule() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async (body: CreateGearModuleBody) => {
            const res = await axiosInstance.post<GearModuleItem>(masterDataRoutes.api.gearModules(), body);
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['master-data', 'gear-modules'] });
            toast.success('Gear module created.');
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to create Gear module.'));
        },
    });
}

export function useUpdateGearModule() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ id, body }: { id: string; body: UpdateGearModuleBody }) => {
            const res = await axiosInstance.patch<{ message: string; gearModule: GearModuleItem }>(
                masterDataRoutes.api.gearModule(id),
                body
            );
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['master-data', 'gear-modules'] });
            toast.success('Gear module updated.');
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to update Gear module.'));
        },
    });
}

export function useCreateReason() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async (body: CreateReasonBody) => {
            const res = await axiosInstance.post<ReasonItem>(masterDataRoutes.api.reasons(), body);
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['master-data', 'reasons'] });
            toast.success('Reason created.');
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to create reason.'));
        },
    });
}

export function useUpdateReason() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ id, body }: { id: string; body: UpdateReasonBody }) => {
            const res = await axiosInstance.patch<{ message: string; reason: ReasonItem }>(
                masterDataRoutes.api.reason(id),
                body
            );
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['master-data', 'reasons'] });
            toast.success('Reason updated.');
        },
        onError: (err) => {
            toast.error(getApiErrorMessage(err, 'Failed to update reason.'));
        },
    });
}
