import { type ReactNode, useEffect, useState } from "react";

// Simple text constant for error message, could be exported from a constants file
export const NO_INTERNET_ERROR = "No Internet Connection";

const NetworkWrapper = ({ children }: { children: ReactNode }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOnline) {
    // We can throw an error to be caught by ErrorBoundary if we want to use the generic fallback
    // OR just return the NoInternet component directly.
    // The user's requested App.tsx structure has:
    // error.message === NO_INTERNET_ERROR ? <NoInternet ... />
    // This implies ErrorBoundary catches an error with that message.
    // So let's try to throw if offline?
    // However, the user also has <NetworkWrapper> inside ErrorBoundary.
    // If NetworkWrapper returns <NoInternet/> directly, it works too.
    // BUT the ErrorBoundary fallback has logic for NO_INTERNET_ERROR.
    // So if I just render NoInternet here, the ErrorBoundary won't trigger.
    // If I throw an Error(NO_INTERNET_ERROR), then ErrorBoundary catches it.
    // Let's do that to match the user's apparent intent with the ErrorBoundary logic.

    // Actually, throwing in render is sometimes tricky with React lifecycle in recent versions or just works.
    // Let's safe bet: Throwing in render will be caught by ErrorBoundary.
    throw new Error(NO_INTERNET_ERROR);
  }

  return <>{children}</>;
};

export default NetworkWrapper;
