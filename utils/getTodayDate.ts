export const getTodayDate = (): string => {
    const today = new Date();

    const date = today.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
    });

    const day = today.toLocaleDateString('en-IN', {
        weekday: 'long',
    });

    return `${date}, ${day}`;
};