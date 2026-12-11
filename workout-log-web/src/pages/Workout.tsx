import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchWorkoutDetail } from "../lib/workout";
import type { WorkoutDetail } from "../types/workout";

export const Workout = () => {
  const params = useParams();

  const [workoutDetail, setWorkoutDetail] = useState<WorkoutDetail>();

  useEffect(() => {
    if (params.workoutId === undefined) {
      return;
    }

    const quantificationWorkoutId = Number(params.workoutId);

    const fetchWorkout = async () => {
      const result = await fetchWorkoutDetail(quantificationWorkoutId);
      if (result.ok) {
        setWorkoutDetail(result.data);
      } else {
        console.log(result.errors);
      }
    };
    fetchWorkout();
  }, [params.workoutId]);

  return (
    <>
      <h1>{workoutDetail?.date}</h1>
      <p>{workoutDetail?.memo}</p>
    </>
  );
};
