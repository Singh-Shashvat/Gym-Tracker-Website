import { useQuery } from "@tanstack/react-query";
import { apiInstance } from "./apiInstance";
import type { IExerciseTypesResponce } from "./bodyParts.types";
import queryKeys from "../queryKeys";

export const useGetExerciseTypes = () => {
  const getExerciseTypes = async () => {
    try {
      const response =
        await apiInstance.get<IExerciseTypesResponce>("/exercisetypes");
      return response.data.data;
    } catch (error) {
      console.error("Error in fetching data", error);
      throw error;
    }
  };

  return useQuery({
    queryKey: [queryKeys.GET_EXERCISE_TYPES],
    queryFn: getExerciseTypes,
    retry: 1,
    staleTime: Infinity,
  });
};
