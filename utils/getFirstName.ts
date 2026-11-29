export const getFirstName = (name: string, maxLength = 7): string => {
    const firstName = name.trim().split(/\s+/)[0] ?? '';

    if (!firstName) return '';

    const formatted =
        firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    return formatted.length > maxLength
        ? `${formatted.slice(0, maxLength - 1)}…`
        : formatted;
};