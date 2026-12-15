import type { FileUploadRules } from '@/components/ui/FileDropzone';

export const issueFrequencyOptions = [
    { value: 'every_time', label: 'Every time' },
    { value: 'often', label: 'Often' },
    { value: 'sometimes', label: 'Sometimes' },
    { value: 'once', label: 'Happened once' },
    { value: 'not_sure', label: 'Not sure' },
] as const;

export const affectedUsersOptions = [
    { value: 'only_me', label: 'Only me' },
    { value: 'my_team', label: 'My team' },
    { value: 'multiple_departments', label: 'Multiple departments' },
    { value: 'all_users', label: 'All users' },
    { value: 'not_sure', label: 'Not sure' },
] as const;

export const workaroundOptions = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
    { value: 'not_sure', label: 'Not sure' },
] as const;

export const deviceBrowserOptions = [
    { value: 'chrome', label: 'Chrome' },
    { value: 'safari', label: 'Safari' },
    { value: 'edge', label: 'Edge' },
    { value: 'firefox', label: 'Firefox' },
    { value: 'iphone', label: 'iPhone' },
    { value: 'android', label: 'Android' },
] as const;

export const affectedDepartmentOptions = [
    { id: 'operations', title: 'Operations' },
    { id: 'commercial', title: 'Commercial' },
    { id: 'logistics', title: 'Logistics' },
    { id: 'finance', title: 'Finance' },
    { id: 'other', title: 'Other' },
] as const;

const megabyte = 1024 * 1024;

export const evidenceUploadRules: FileUploadRules = {
    minFiles: 1,
    maxFiles: 5,
    maxFileSize: 100 * megabyte,
    accept: {
        'image/png': ['.png'],
        'image/jpeg': ['.jpg', '.jpeg'],
        'image/webp': ['.webp'],
        'video/mp4': ['.mp4'],
        'video/quicktime': ['.mov'],
    },
};

export const supportingMaterialUploadRules: FileUploadRules = {
    ...evidenceUploadRules,
    minFiles: 0,
    accept: {
        ...evidenceUploadRules.accept,
        'application/pdf': ['.pdf'],
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
};

export const titleLength = { min: 8, max: 120 };
