import type {
  AuthSession,
  SignInOutput,
  GetCurrentUserOutput,
} from "@aws-amplify/auth";

export interface IAwsApiResponse<T> {
  success: boolean;
  errorMsg?: string | null;
  response?: T | null;
}

export interface ISignUpData {
  email: string;
  password: string;
}

export interface ILoginData {
  email: string;
  password: string;
}

export interface IAwsAmplifyAuthContextType {
  handleSignUp: (data: ISignUpData) => Promise<IAwsApiResponse<void>>;
  handleSignIn: (data: ILoginData) => Promise<IAwsApiResponse<SignInOutput>>;
  signOutUser: () => Promise<IAwsApiResponse<void>>;
  getCurrentUserSessions: (
    forceRefresh?: boolean
  ) => Promise<IAwsApiResponse<AuthSession>>;
  getCurrentLoggedInUser: () => Promise<IAwsApiResponse<GetCurrentUserOutput>>;
}
