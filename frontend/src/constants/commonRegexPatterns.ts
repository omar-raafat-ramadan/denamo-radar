export const commonRegexPatterns = {
    profileFullName: /^[\p{L}\p{M}\s'.-]{2,}$/u,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    companyEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^.{8,}$/,
    phoneNumber: /^\+?[0-9\s-]{7,20}$/,
    uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
};
