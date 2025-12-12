import { BrowserRouter, Route, Routes as AppRoutes } from "react-router-dom";
import { APP_ROUTES } from ".";
import AuthLoading from "@/modules/authLoading/AuthLoading";
import Dashboard from "@/modules/Dashboard/Dashboard";

const Routes = () => {
  return (
    <BrowserRouter>
      <AppRoutes>
        <Route path={APP_ROUTES.ROOT} element={<AuthLoading />} />
        <Route path={APP_ROUTES.APP.DASHBOARD} element={<Dashboard />} />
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
