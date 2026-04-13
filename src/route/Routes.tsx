import { BrowserRouter, Route, Routes as AppRoutes } from "react-router-dom";
import { APP_ROUTES } from ".";
import AuthLoading from "@/modules/authLoading/AuthLoading";
import { Dashboard } from "@/modules/gym/Dashboard";
import UnauthenticatedRoute from "./unauthenticated/UnauthenticatedRoute";
import UnAuthenticatedUserLayout from "./unauthenticated/UnAuthenticatedUserLayout";
import Login from "@/modules/auth/pages/Login";
import { Routine } from "@/modules/gym/RoutineScreen";
import { Meals } from "@/modules/gym/MealScreen";
import { Profile } from "@/modules/gym/ProfileScreen";
import MainLayout from "@/layout/Layout";

const Routes = () => {
  return (
    <BrowserRouter>
      <AppRoutes>
        <Route element={<MainLayout />}>
          <Route path={APP_ROUTES.ROOT} element={<AuthLoading />} />
          <Route path={APP_ROUTES.APP.DASHBOARD} element={<Dashboard />} />
          <Route path={APP_ROUTES.APP.ROUTINE} element={<Routine />} />
          <Route path={APP_ROUTES.APP.MEAL} element={<Meals />} />
          <Route path={APP_ROUTES.APP.PROFILE} element={<Profile />} />
        </Route>

        <Route
          path={APP_ROUTES.ROOT}
          element={
            <UnauthenticatedRoute>
              <UnAuthenticatedUserLayout />
            </UnauthenticatedRoute>
          }
        >
          <Route path={APP_ROUTES.AUTH.LOGIN} element={<Login />} />
        </Route>

        {/* Add more routes here */}
        <Route
          path={APP_ROUTES.NOT_FOUND}
          element={<div className="p-10 text-center">404 Not Found</div>}
        />
      </AppRoutes>
    </BrowserRouter>
  );
};

export default Routes;
