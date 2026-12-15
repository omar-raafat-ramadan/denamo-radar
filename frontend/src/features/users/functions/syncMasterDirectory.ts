import { queryClient } from '@/core/http/config';
import { getMockDepartmentList } from '@/features/departments/functions/getMockDepartmentList';
import { departmentsQueryKey } from '@/features/departments/routes/departmentsRoutes';

import { usersQueryKey } from '../routes/usersRoutes';

import { getMockUserList } from './getMockUserList';

/** Dummy mode only: users and departments reference each other (HODs, members), so any change refreshes both lists. */
export function syncMasterDirectory(): void {
    queryClient.setQueryData(usersQueryKey, { data: getMockUserList() });
    queryClient.setQueryData(departmentsQueryKey, { data: getMockDepartmentList() });
}
