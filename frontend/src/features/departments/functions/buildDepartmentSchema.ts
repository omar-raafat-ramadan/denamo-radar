import { z } from 'zod';

import { departmentNameMaxLength, departmentNameMinLength } from '../constants/departmentValidation';

/** Form value for "no HOD", since a select can't hold `null`. */
export const noHodValue = 'none';

export function buildDepartmentSchema() {
    return z.object({
        name: z
            .string()
            .trim()
            .min(departmentNameMinLength, `Enter at least ${departmentNameMinLength} characters.`)
            .max(departmentNameMaxLength, `Keep it under ${departmentNameMaxLength} characters.`),
        hodId: z.string().min(1, 'This field is required.'),
    });
}

export type DepartmentFormValues = z.infer<ReturnType<typeof buildDepartmentSchema>>;
