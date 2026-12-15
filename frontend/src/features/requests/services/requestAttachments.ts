import type { AxiosInstance } from 'axios';

import { requestsRoutes } from '../routes/requestsRoutes';

export async function uploadRequestAttachments(
    axiosInstance: AxiosInstance,
    requestId: string,
    files: File[]
): Promise<void> {
    for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        await axiosInstance.post(requestsRoutes.api.attachments(requestId), formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    }
}

export async function downloadRequestAttachment(
    axiosInstance: AxiosInstance,
    downloadUrl: string,
    fileName: string
): Promise<void> {
    const res = await axiosInstance.get<Blob>(downloadUrl, { responseType: 'blob' });
    const blobUrl = window.URL.createObjectURL(res.data);
    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = fileName;
    anchor.target = '_blank';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => window.URL.revokeObjectURL(blobUrl), 10_000);
}
