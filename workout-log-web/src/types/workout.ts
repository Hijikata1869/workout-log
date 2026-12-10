export type Workout = {
    id: number;
    date: string;
    memo: string | null;
};

export type WorkoutSet = {
    id: number;
    weight: string | null;
    reps: number | null;
    interval_seconds: number | null;
};

export type Exercise = {
    id: number;
    name: string;
};

export type WorkoutExercise = {
    id: number;
    exercise: Exercise;
    memo: string | null; 
    sets: WorkoutSet[];
};

export type WorkoutDetail = {
    id: number;
    date: string;
    memo: string | null;
    exercises: WorkoutExercise[];
};