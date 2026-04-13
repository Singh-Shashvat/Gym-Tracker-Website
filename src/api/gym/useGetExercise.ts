import { useQuery } from "@tanstack/react-query";
import { apiInstance } from "./apiInstance";
import type { IExerciseResponse, IExerciseParams } from "./bodyParts.types";
import queryKeys from "../queryKeys";

export const useGetExercise = (params: IExerciseParams) => {
  const getExercise = async (params: IExerciseParams) => {
    try {
      const response = await apiInstance.get<IExerciseResponse>(`/exercises`, {
        params: {
          ...(params.bodyPart && { bodyParts: params.bodyPart }),
          ...(params.exerciseType && { exerciseType: params.exerciseType }),
          limit: 25,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Error in fetching data", error);
    }
  };

  return useQuery({
    queryKey: [queryKeys.GET_EXERCISE, params],
    queryFn: () => getExercise(params),
    enabled: !!params.bodyPart || !!params.exerciseType,
  });
};
