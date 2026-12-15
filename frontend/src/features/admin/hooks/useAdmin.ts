'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { queryClient } from '@/core/http/config';
import useAxios from '@/core/http/hooks/useAxios';
import useGet from '@/core/http/hooks/useGet';
import { getApiErrorMessage } from '@/core/http/utils/getApiErrorMessage';
import type { Permission } from '@/modules/auth/enums/Permission';
import type { UserRole } from '@/modules/auth/enums/UserRole';

import { adminRoutes } from '../routes/adminRoutes';
import type {
    AdminDepartment,
    AdminUser,
    CreateDepartmentBody,
    PermissionCatalogItem,
    QueryUsersParams,
    RoleWithPermissions,
    UpdateDepartmentBody,
    UpdateUserBody,
} from '../types/Admin';

type PaginatedUsersResponse = {
    items: AdminUser[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
};

export function useUsers(params: QueryUsersParams = {}, enabled = true) {
    const query = useGet<PaginatedUsersResponse>(adminRoutes.api.users(), {
        keys: ['admin', 'users', JSON.stringify(params)],
        queryParams: params,
        enabled,
    });
    return {
        ...query,
        users: query.response?.items ?? [],
        meta: query.response?.meta ?? null,
    };
}

export function useUserDetails(id: string | null) {
    const query = useGet<AdminUser>(id ? adminRoutes.api.user(id) : null, {
        keys: ['admin', 'users', 'detail', id ?? ''],
        enabled: Boolean(id),
    });
    return {
        ...query,
        user: query.response ?? null,
    };
}

export function useUpdateUser() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ id, body }: { id: string; body: UpdateUserBody }) => {
            const res = await axiosInstance.patch<AdminUser>(adminRoutes.api.user(id), body);
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
            toast.success('User updated.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to update user.')),
    });
}

export function useUpdateUserRole() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ id, role }: { id: string; role: UserRole }) => {
            const res = await axiosInstance.patch<{ message: string; user: AdminUser }>(adminRoutes.api.userRole(id), { role });
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
            toast.success('User role updated.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to update role.')),
    });
}

export function useUpdateUserStatus() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
            const res = await axiosInstance.patch<{ message: string; user: AdminUser }>(adminRoutes.api.userStatus(id), { isActive });
            return res.data;
        },
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
            toast.success(variables.isActive ? 'User activated.' : 'User deactivated.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to update user status.')),
    });
}

export function useDepartmentsList(enabled = true) {
    const query = useGet<AdminDepartment[]>(adminRoutes.api.departments(), {
        keys: ['admin', 'departments'],
        enabled,
        staleTime: 60_000,
    });
    return {
        ...query,
        departments: query.response ?? [],
    };
}

export function useDepartmentsByHod(userId: string | null) {
    const query = useGet<AdminDepartment[]>(userId ? adminRoutes.api.departmentsByHod(userId) : null, {
        keys: ['admin', 'departments', 'hod', userId ?? ''],
        enabled: Boolean(userId),
    });
    return {
        ...query,
        departments: query.response ?? [],
    };
}

export function useCreateDepartment() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async (body: CreateDepartmentBody) => {
            const res = await axiosInstance.post<AdminDepartment>(adminRoutes.api.departments(), body);
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['admin', 'departments'] });
            toast.success('Department created.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to create department.')),
    });
}

export function useUpdateDepartment() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ id, body }: { id: string; body: UpdateDepartmentBody }) => {
            const res = await axiosInstance.patch<{ message: string; department: AdminDepartment }>(
                adminRoutes.api.department(id),
                body
            );
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['admin', 'departments'] });
            toast.success('Department updated.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to update department.')),
    });
}

export function useAssignDepartmentHod() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ id, hodId }: { id: string; hodId: string | null }) => {
            const res = await axiosInstance.patch<{ message: string; department: AdminDepartment }>(
                adminRoutes.api.departmentHod(id),
                { hodId }
            );
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['admin', 'departments'] });
            void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
            toast.success('Department HOD updated.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to assign HOD.')),
    });
}

export function useRoles(enabled = true) {
    const query = useGet<RoleWithPermissions[]>(adminRoutes.api.roles(), {
        keys: ['admin', 'roles'],
        enabled,
    });
    return {
        ...query,
        roles: query.response ?? [],
    };
}

export function usePermissionCatalog(enabled = true) {
    const query = useGet<PermissionCatalogItem[]>(adminRoutes.api.permissions(), {
        keys: ['admin', 'permissions'],
        enabled,
    });
    return {
        ...query,
        permissions: query.response ?? [],
    };
}

export function useUpdateRolePermissions() {
    const { axiosInstance } = useAxios();
    return useMutation({
        mutationFn: async ({ role, permissions }: { role: UserRole; permissions: Permission[] }) => {
            const res = await axiosInstance.put<{ message: string; role: UserRole; permissions: Permission[] }>(
                adminRoutes.api.rolePermissions(role),
                { permissions }
            );
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['admin', 'roles'] });
            toast.success('Role permissions updated.');
        },
        onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to update role permissions.')),
    });
}
