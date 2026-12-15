import { z } from 'zod';

import { userNameMaxLength, userNameMinLength, userRoles } from '../constants/userOptions';

export function buildUserSchema() {
    return z.object({
        name: z
            .string()
            .trim()
            .min(userNameMinLength, `Enter at least ${userNameMinLength} characters.`)
            .max(userNameMaxLength, `Keep it under ${userNameMaxLength} characters.`),
        role: z.enum(userRoles, { error: 'This field is required.' }),
        departmentId: z.string().min(1, 'This field is required.'),
        hodDepartmentIds: z.array(z.string()),
    });
}

export type UserFormValues = z.infer<ReturnType<typeof buildUserSchema>>;
