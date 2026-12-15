export type Meta = {
    total: number;
    per_page: number;
    current_page: number;
    first_page: number;
    last_page: number;
    next_page: number | null;
    prev_page: number | null;
    from: number | null;
    to: number | null;
    path?: string;
    current_page_url?: string;
    next_page_url?: string | null;
    prev_page_url?: string | null;
    first_page_url?: string;
    last_page_url?: string;
};
