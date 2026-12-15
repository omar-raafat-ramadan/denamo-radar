import { arabicIndicDigits, easternArabicIndicDigits } from '../constants/arabicNumber';

const decimalDisplayOptions: Intl.NumberFormatOptions = {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
};

export function roundToDecimals(value: number, decimalPlaces = 3): number {
    return Number.parseFloat(value.toFixed(decimalPlaces));
}

export function formatDecimalNumber(value: number): string {
    return roundToDecimals(value, 2).toLocaleString(undefined, decimalDisplayOptions);
}

export function normalizeNumbers(value: string): string {
    return value
        .replace(/[٠-٩]/g, (digit) => String(arabicIndicDigits.indexOf(digit)))
        .replace(/[۰-۹]/g, (digit) => String(easternArabicIndicDigits.indexOf(digit)))
        .replace(/٫/g, '.')
        .replace(/[٬،]/g, '');
}
