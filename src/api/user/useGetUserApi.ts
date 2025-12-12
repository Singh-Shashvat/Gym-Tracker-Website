import AxiosService from "../../config/apiConfig";
import { useQuery } from "@tanstack/react-query";
import queryKeys from "../queryKeys";
import type { IUser } from "./user.types";

interface IUseGetUserParams {
  refetchEnabled?: boolean;
}

const useGetUserApi = ({ refetchEnabled = false }: IUseGetUserParams) => {
  const getUserByToken = async () => {
    try {
      // Ensure proper URL formatting - remove leading slash if baseURL ends with slash
      const response = await AxiosService.get<IUser>(`users/me`);
      return response.data;
    } catch (error) {
      console.error("Error fetching user data:", error);
      throw error;
    }
  };

  return useQuery({
    queryKey: [queryKeys.GET_USER_ME],
    enabled: refetchEnabled, // Only enable if we have an ID and refetchEnabled is true
    queryFn: () => getUserByToken(),
    retry: 1, // Limit retries on failure
  });
};
export default useGetUserApi;
