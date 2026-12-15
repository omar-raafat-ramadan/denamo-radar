// Simple utility to resolve effective values with 3-tier fallback
export function resolveProperty<T>(propValue: T | undefined, presetValue: T | undefined, defaultValue: T): T {
    return propValue ?? presetValue ?? defaultValue;
}
