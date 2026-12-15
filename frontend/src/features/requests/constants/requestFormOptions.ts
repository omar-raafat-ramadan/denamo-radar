import type { FileUploadRules } from '@/components/ui/FileDropzone';

export const issueFrequencyOptions = [
    { value: 'Every time', label: 'Every time' },
    { value: 'Often', label: 'Often' },
    { value: 'Sometimes', label: 'Sometimes' },
    { value: 'Happened once', label: 'Happened once' },
    { value: 'Not sure', label: 'Not sure' },
] as const;

export const affectedUsersOptions = [
    { value: 'Only me', label: 'Only me' },
    { value: 'My team', label: 'My team' },
    { value: 'Multiple departments', label: 'Multiple departments' },
    { value: 'All users', label: 'All users' },
    { value: 'Not sure', label: 'Not sure' },
] as const;

export const workaroundOptions = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
    { value: 'not_sure', label: 'Not sure' },
] as const;

export const deviceBrowserOptions = [
    { value: 'Chrome', label: 'Chrome' },
    { value: 'Safari', label: 'Safari' },
    { value: 'Edge', label: 'Edge' },
    { value: 'Firefox', label: 'Firefox' },
    { value: 'iPhone', label: 'iPhone' },
    { value: 'Android', label: 'Android' },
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
    minFiles: 0,
    maxFiles: 10,
    maxFileSize: 100 * megabyte,
    accept: {
        ...evidenceUploadRules.accept,
        'application/pdf': ['.pdf'],
        'application/msword': ['.doc'],
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
        'application/vnd.ms-excel': ['.xls'],
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
        'application/vnd.ms-powerpoint': ['.ppt'],
        'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
        'text/csv': ['.csv'],
        'text/plain': ['.txt'],
    },
};

export const titleLength = { min: 8, max: 120 };
