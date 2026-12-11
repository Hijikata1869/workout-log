import type { Workout, WorkoutDetail } from "../types/workout";
import type { ApiResult, ErrorResponse } from "../types/api";

export const createWorkout = async (date: string): Promise<
ApiResult<Workout>> => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}workouts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            workout: {
            date: date,
            },
        }),
        credentials: "include",
        });

        if (res.ok) {
        const data: Workout = await res.json();
        return { ok: true, data };
        } else {
        const errorResponse: ErrorResponse = await res.json();
        const errorMessages = errorResponse.errors;
        console.error(errorMessages);
        return { ok: false, errors: errorMessages };
        }
    } catch (error) {
        console.error(error);
        return { ok: false, errors: ["通信に失敗しました"]}
    }
}

export const fetchWorkoutDetail = async (id: number): Promise<ApiResult<WorkoutDetail>> => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}workouts/${id}`, {
            credentials: "include"
        });

        if (res.ok) {
            const data: WorkoutDetail = await res.json();
            return { ok: true, data };
        } else {
            const errorResponse: ErrorResponse = await res.json();
            const errorMessages = errorResponse.errors;
            console.error(errorMessages);
            return { ok: false, errors: errorMessages };
        }
    } catch (error) {
        console.error(error);
        return { ok: false, errors: ["通信に失敗しました"] };
    }
};