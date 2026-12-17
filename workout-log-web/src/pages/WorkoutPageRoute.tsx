import { useParams } from "react-router";
import { WorkoutPage } from "./WorkoutPage";

export const WorkoutPageRoute = () => {
  const params = useParams();

  const workoutId = Number(params.workoutId);

  if (Number.isNaN(workoutId)) {
    return <p>不正なIDです</p>;
  }

  return <WorkoutPage key={workoutId} workoutId={workoutId} />;
};
