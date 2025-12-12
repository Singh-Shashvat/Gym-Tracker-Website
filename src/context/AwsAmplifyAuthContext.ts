import { createContext, useContext } from "react";
import type { IAwsAmplifyAuthContextType } from "@/types/amplifyAuth.types";

export const AwsAmplifyAuthContext = createContext<
  IAwsAmplifyAuthContextType | undefined
>(undefined);

export const useAwsAmplifyAuthContent = () => {
  const ctx = useContext(AwsAmplifyAuthContext);
  if (!ctx) {
    throw new Error(
      "useAwsAmplifyAuthContent must be used within AwsAmplifyAuthProvider"
    );
  }
  return ctx;
};
