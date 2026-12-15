export function normalizeProgressValue(value: number | undefined): number {
    return Math.min(100, Math.max(0, value ?? 0));
}
