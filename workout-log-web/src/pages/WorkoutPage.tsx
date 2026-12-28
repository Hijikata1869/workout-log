import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { fetchWorkoutDetail } from "../lib/workout";
import { fetchExercises } from "../lib/exercise";
import type { WorkoutDetail } from "../types/workout";
import type { Exercise } from "../types/exercise";
import { ModalContent } from "../components/ModalContent";

type WorkoutDetailState =
  | { status: "loading" }
  | { status: "success"; data: WorkoutDetail }
  | { status: "error" };

type Props = {
  workoutId: number;
};

export const WorkoutPage = ({ workoutId }: Props) => {
  const [detailState, setDetailState] = useState<WorkoutDetailState>({
    status: "loading",
  });
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const fetchExercise = useCallback(async () => {
    const result = await fetchExercises();
    if (result.ok) {
      setExercises(result.data);
    } else {
      console.error(result.errors);
    }
  }, []);

  useEffect(() => {
    const fetchWorkout = async () => {
      const result = await fetchWorkoutDetail(workoutId);
      if (result.ok) {
        setDetailState({ status: "success", data: result.data });
      } else {
        console.error(result.errors);
        setDetailState({ status: "error" });
      }
    };

    fetchWorkout();
    // awaitの後なので同期ではない。set-state-in-effectの偽陽性
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchExercise();
  }, [workoutId, fetchExercise]);

  if (detailState.status === "loading") {
    return <p>読み込み中</p>;
  }

  if (detailState.status === "error") {
    return <p>読み込みに失敗しました</p>;
  }

  return (
    <div className="p-5">
      <h1 className="text-4xl pb-5 font-bold">{detailState.data.date}</h1>
      <div className="mb-5">
        {exercises.map((exercise) => (
          <p key={exercise.id}>{exercise.name}</p>
        ))}
        <button
          className="p-1 mt-1 rounded bg-gray-500 text-gray-100 cursor-pointer"
          type="button"
          onClick={() => setIsOpen(true)}
        >
          種目を追加する
        </button>
        {isOpen &&
          createPortal(
            <ModalContent
              onClose={() => setIsOpen(false)}
              onCreated={fetchExercise}
            />,
            document.body,
          )}
      </div>
      <div>
        {detailState.data.exercises.map((workoutExercise) => (
          <div key={workoutExercise.id} className="mb-5">
            <h2 className="text-2xl mb-2 border-b">
              {workoutExercise.exercise.name}
            </h2>
            <p className="pb-2">
              一言メモ：
              {workoutExercise.memo ? workoutExercise.memo : "メモはありません"}
            </p>
            {workoutExercise.sets.map((set, index) => (
              <div key={set.id} className="pb-4">
                <p className="pb-1 font-bold">{index + 1}セット目</p>
                <p className="pb-1">
                  重さ：{set.weight ? `${set.weight}kg` : "-"}
                </p>
                <p className="pb-1">回数：{set.reps ? `${set.reps}回` : "-"}</p>
                <p className="pb-1">
                  インターバル：
                  {set.interval_seconds ? `${set.interval_seconds}秒` : "-"}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
