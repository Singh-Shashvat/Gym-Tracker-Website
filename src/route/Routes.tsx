import { BrowserRouter, Route, Routes as AppRoutes } from "react-router-dom";
import { APP_ROUTES } from ".";
import AuthLoading from "@/modules/authLoading/AuthLoading";
import Dashboard from "@/modules/Dashboard/Dashboard";
import UnauthenticatedRoute from "./unauthenticated/UnauthenticatedRoute";
import UnAuthenticatedUserLayout from "./unauthenticated/UnAuthenticatedUserLayout";
import Login from "@/modules/auth/pages/Login";

const Routes = () => {
  return (
    <BrowserRouter>
      <AppRoutes>
        <Route path={APP_ROUTES.ROOT} element={<AuthLoading />} />
        <Route path={APP_ROUTES.APP.DASHBOARD} element={<Dashboard />} />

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
