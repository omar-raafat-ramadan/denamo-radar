export type ErrorResponse = {
    message: string;
    errors?: Array<{
        rule?: string;
        field?: string;
        message?: string;
    }>;
};
