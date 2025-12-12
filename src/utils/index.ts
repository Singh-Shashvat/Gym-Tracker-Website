import axios from "axios";

export const getMessageFromError = (error: unknown): string => {
  const fallback = "Something went wrong";

  // 1. If error is a simple string
  if (typeof error === "string") return error;

  // 2. Axios error (Backend)
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;

    return responseData?.error?.message || responseData?.message || fallback;
  }

  // 3. Amplify or any object with a message
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as Record<string, unknown>).message === "string"
  ) {
    return (error as { message: string }).message || fallback;
  }

  // 4. JS Error instance
  if (error instanceof Error) {
    return error.message || fallback;
  }

  // 5. Unknown fallback
  return fallback;
};
