import { useCallback, type ReactNode } from "react";

import {
  signUp,
  signIn,
  signOut,
  fetchAuthSession,
  getCurrentUser,
  type AuthSession,
  type GetCurrentUserOutput,
  type SignInOutput,
} from "@aws-amplify/auth";

import { useAuthStore } from "@/store/authStore";
import { getMessageFromError } from "@/utils";
import { RETURN_TO_KEY } from "@/route";
import { AwsAmplifyAuthContext } from "./AwsAmplifyAuthContext";

import type {
  IAwsApiResponse,
  ILoginData,
  ISignUpData,
} from "@/types/amplifyAuth.types";

export const AwsAmplifyAuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const setUser = useAuthStore((s) => s.setUser);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  // ------------------------------
  // SIGN UP
  // ------------------------------
  const handleSignUp = useCallback(
    async (data: ISignUpData): Promise<IAwsApiResponse<void>> => {
      try {
        await signUp({
          username: data.email,
          password: data.password,
          options: {
            userAttributes: { email: data.email },
          },
        });

        return { success: true };
      } catch (err) {
        return { success: false, errorMsg: getMessageFromError(err) };
      }
    },
    []
  );

  // ------------------------------
  // SIGN IN
  // ------------------------------
  const handleSignIn = useCallback(
    async (data: ILoginData): Promise<IAwsApiResponse<SignInOutput>> => {
      try {
        const response = await signIn({
          username: data.email,
          password: data.password,
        });

        return { success: true, response };
      } catch (err) {
        return { success: false, errorMsg: getMessageFromError(err) };
      }
    },
    []
  );

  // ------------------------------
  // SIGN OUT
  // ------------------------------
  const signOutUser = useCallback(async (): Promise<IAwsApiResponse<void>> => {
    try {
      await signOut();
      clearAuth();
      localStorage.removeItem(RETURN_TO_KEY);

      return { success: true };
    } catch (err) {
      return { success: false, errorMsg: getMessageFromError(err) };
    }
  }, [clearAuth]);

  // ------------------------------
  // SESSION TOKENS
  // ------------------------------
  const getCurrentUserSessions = useCallback(
    async (forceRefresh = false): Promise<IAwsApiResponse<AuthSession>> => {
      try {
        const session = await fetchAuthSession({ forceRefresh });
        return { success: true, response: session };
      } catch (err) {
        return { success: false, errorMsg: getMessageFromError(err) };
      }
    },
    []
  );

  // ------------------------------
  // CURRENT USER
  // ------------------------------
  const getCurrentLoggedInUser = useCallback(async (): Promise<
    IAwsApiResponse<GetCurrentUserOutput>
  > => {
    try {
      const user = await getCurrentUser();
      setUser(user);
      return { success: true, response: user };
    } catch (err) {
      clearAuth();
      return { success: false, errorMsg: getMessageFromError(err) };
    }
  }, [setUser, clearAuth]);

  // ------------------------------
  // RETURN PROVIDER
  // ------------------------------
  return (
    <AwsAmplifyAuthContext.Provider
      value={{
        handleSignUp,
        handleSignIn,
        signOutUser,
        getCurrentUserSessions,
        getCurrentLoggedInUser,
      }}
    >
      {children}
    </AwsAmplifyAuthContext.Provider>
  );
};
