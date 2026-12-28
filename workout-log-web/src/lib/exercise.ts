import type { ApiResult, ErrorResponse } from "../types/api";
import type { Exercise } from "../types/exercise";

export const fetchExercises = async (): Promise<ApiResult<Exercise[]>> => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}exercises`, {
            credentials: "include"
        })

        if (res.ok) {
            const data: Exercise[] = await res.json();
            return { ok: true, data }
        } else {
            const errorResponse: ErrorResponse = await res.json();
            const errorMessages = errorResponse.errors;
            console.error(errorMessages);
            return { ok: false, errors: errorMessages};
        }
    } catch (error) {
        console.error(error);
        return { ok: false, errors: ["通信に失敗しました"]};
    }
};

export const createExercise = async (name: string): Promise<ApiResult<Exercise>> => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}exercises`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            exercise: {
                name: name,
            },
        }),
        credentials: "include",
        })

        if (res.ok) {
            const data: Exercise = await res.json();
            return { ok: true, data };
        } else {
            const errorResponse: ErrorResponse = await res.json();
            const errorMessages = errorResponse.errors;
            console.error(errorMessages);
            return { ok: false, errors: errorMessages }
        }
    } catch (error) {
        console.error(error);
        return { ok: false, errors: ["通信に失敗しました"]};
    }
};