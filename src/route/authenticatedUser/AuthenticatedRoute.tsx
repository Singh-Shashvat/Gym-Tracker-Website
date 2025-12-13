import React from "react";

interface IAuthenticatedRouteProps {
  children: React.ReactNode;
}

const AuthenticatedRoute = ({ children }: IAuthenticatedRouteProps) => {
  return <>{children}</>;
};

export default AuthenticatedRoute;
