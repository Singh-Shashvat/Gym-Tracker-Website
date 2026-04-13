import { useQuery } from "@tanstack/react-query";
import { apiInstance } from "./apiInstance";
import type { IBodyPartsResponce } from "./bodyParts.types";
import queryKeys from "../queryKeys";

export const useGetBodyParts = () => {
  const getBodyParts = async () => {
    try {
      const response = await apiInstance.get<IBodyPartsResponce>(`/bodyparts`);
      return response.data.data;
    } catch (error) {
      console.error("error fetching user data", error);
      throw error;
    }
  };

  return useQuery({
    queryKey: [queryKeys.GET_BODY_PARTS],
    queryFn: getBodyParts,
    retry: 1,
    staleTime: Infinity,
  });
};
