export interface PaginatedResult<T> {
    data: T[];
    limit: number;
    page: number;
    total_pages: number;
    total_data: number;
}

export function paginate<T>(
    items: T[],
    page = 1,
    limit = 10
): PaginatedResult<T> {
    const total_data = items.length;
    const total_pages = Math.max(1, Math.ceil(total_data / limit));

    const start = (page - 1) * limit;
    const end = start + limit;

    return {
        data: items.slice(start, end),
        limit,
        page,
        total_pages,
        total_data
    };
}