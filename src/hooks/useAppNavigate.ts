import { APP_ROUTES } from "@/route";
import { useMemo } from "react";

import { type NavigateOptions, useNavigate } from "react-router";

// example how to send options
// Sending -->
// navigate.toOtpVerification({ state: { isLoginFlow: true } })

// Receiving -->
// const { state } = useLocation();
// const { isLoginFlow } = state;

const useAppNavigate = () => {
  const navigate = useNavigate();

  const typeSafeNavigate = useMemo(
    () => ({
      to: (path: string, option?: NavigateOptions) => navigate(path, option),
      goBack: (level = -1) => navigate(level),

      toErrorPage: (option?: NavigateOptions) =>
        navigate(APP_ROUTES.ERROR, option),
      // Unauthenticated routes
      toRoot: (option?: NavigateOptions) => navigate(APP_ROUTES.ROOT, option),

      // Authentication routes
      toLogin: (option?: NavigateOptions) =>
        navigate(APP_ROUTES.AUTH.LOGIN, option),
      toSignUp: (option?: NavigateOptions) =>
        navigate(APP_ROUTES.AUTH.SIGN_UP, { ...option, replace: true }),
      toLogout: (option?: NavigateOptions) =>
        navigate(APP_ROUTES.AUTH.LOGOUT, { ...option, replace: true }),

      toDashboard: (option?: NavigateOptions) =>
        navigate(APP_ROUTES.APP.DASHBOARD, option),
    }),
    [navigate]
  );

  return typeSafeNavigate;
};

export default useAppNavigate;
