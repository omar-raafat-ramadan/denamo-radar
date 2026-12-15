import type { ValidationConfig } from '@/config/types/ValidationConfig';
import { commonRegexPatterns } from '@/constants/commonRegexPatterns';

export const validationConfig: ValidationConfig = {
    string: { min: 2, max: 255 },
    text: { min: 2, max: 1000 },
    fullName: { min: 2, max: 255, regex: commonRegexPatterns.profileFullName },
    email: { min: 4, max: 255, regex: commonRegexPatterns.email },
    password: { min: 8, max: 64, regex: commonRegexPatterns.password },
    phoneNumber: { min: 7, max: 20, regex: commonRegexPatterns.phoneNumber },
};
