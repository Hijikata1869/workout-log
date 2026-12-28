import { useState } from "react";
import { createExercise } from "../lib/exercise";

type Props = {
  onClose: () => void;
  onCreated: () => void;
};

export const ModalContent = ({ onClose, onCreated }: Props) => {
  const [newExercise, setNewExercise] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChangeNewExercise = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setNewExercise(event.target.value);
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const createRes = await createExercise(newExercise);
      if (!createRes.ok) {
        alert(createRes.errors.join("\n"));
        return;
      }
      onCreated();
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-lg p-6 shadow-lg mx-4 flex flex-col items-center">
        <div className="mb-5 font-bold text-xl">トレーニング種目の追加</div>
        <form className="mb-5" onSubmit={handleSubmit}>
          <input
            className="p-1 border"
            name="newExercise"
            type="text"
            value={newExercise}
            onChange={handleChangeNewExercise}
          />
          <button
            className="p-1 ml-2 rounded bg-orange-500 text-gray-100 cursor-pointer"
            type="submit"
            disabled={isSubmitting}
          >
            種目を追加
          </button>
        </form>
        <button
          className="cursor-pointer p-1 border rounded"
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
        >
          閉じる
        </button>
      </div>
    </div>
  );
};
