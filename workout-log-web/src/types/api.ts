export type ErrorResponse = {
    errors: string[];
};

export type ApiResult<T> = { ok: true; data: T } | { ok: false; errors: string[] };