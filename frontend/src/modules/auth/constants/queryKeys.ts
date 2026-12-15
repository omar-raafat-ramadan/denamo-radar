export const AUTH_QUERY_KEYS = {
    departments: ['auth', 'departments'] as const,
    currentUser: ['auth', 'me'] as const,
    session: ['auth', 'session'] as const,
} as const;
