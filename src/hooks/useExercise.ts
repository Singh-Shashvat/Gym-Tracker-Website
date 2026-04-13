import { useState } from "react";
import { useGetExercise } from "@/api/gym/useGetExercise";

export const useExercises = () => {
  const [bodyPart, setBodyPart] = useState("");
  const [exerciseType, setExerciseTypes] = useState("");

  const { data, isLoading, error } = useGetExercise({ bodyPart, exerciseType });

  return {
    exercises: data,
    isLoading,
    error,
    setBodyPart,
    setExerciseTypes,
    bodyPart,
    exerciseType,
  };
};
