/**
 * Returns true when the given hex color has a relative luminance below the
 * midpoint (i.e. it is visually "dark" and white text should be used on top).
 *
 * Accepts 3- and 6-digit hex strings with or without a leading "#".
 */
export function isHexColorDark(hex: string): boolean {
    const clean = hex.replace('#', '');
    const full = clean.length === 3
        ? clean.split('').map((ch) => ch + ch).join('')
        : clean;

    const red = parseInt(full.substring(0, 2), 16);
    const green = parseInt(full.substring(2, 4), 16);
    const blue = parseInt(full.substring(4, 6), 16);

    if (isNaN(red) || isNaN(green) || isNaN(blue)) return false;

    // Perceived luminance (ITU-R BT.709)
    const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;

    return luminance < 0.5;
}
