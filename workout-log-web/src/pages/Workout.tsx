import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchWorkoutDetail } from "../lib/workout";

export const Workout = () => {
  const params = useParams();

  const [workoutDetail, setWorkoutDetail] = useState([]);

  useEffect(() => {
    if (params.workoutId === undefined) {
      return;
    }

    const quantificationWorkoutId = Number(params.workoutId);

    const fetchWorkout = async () => {
      const result = await fetchWorkoutDetail(quantificationWorkoutId);
      if (result.ok) {
        console.log(result.data);
      } else {
        console.log(result.errors);
      }
    };
    fetchWorkout();
  }, [params.workoutId]);

  return (
    <>
      <h1>今日のワークアウト一覧</h1>
    </>
  );
};
