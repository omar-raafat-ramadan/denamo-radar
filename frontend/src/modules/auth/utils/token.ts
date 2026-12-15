export function isSessionExpired(expiresAt: string, now = new Date()): boolean {
    return new Date(expiresAt).getTime() <= now.getTime();
}

export function createExpiresAt(ttlMs: number, now = new Date()): string {
    return new Date(now.getTime() + ttlMs).toISOString();
}
