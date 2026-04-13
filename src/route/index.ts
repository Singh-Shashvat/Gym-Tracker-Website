export const RETURN_TO_KEY = "returnTo";

export const APP_ROUTES = {
  ROOT: "/",
  ERROR: "/error",
  NOT_FOUND: "*",

  // Unauthenticated routes
  AUTH: {
    LOGIN: "/login",
    SIGN_UP: "/signup",
    LOGOUT: "/logout",
  },

  APP: {
    DASHBOARD: "/dashboard",
    ROUTINE: "/routine",
    MEAL: "/meals",
    PROFILE: "/profile",
  },
} as const;
