import React from "react";

interface IUnauthenticatedRouteProps {
  children: React.ReactNode;
}

const UnauthenticatedRoute = (props: IUnauthenticatedRouteProps) => {
  const { children } = props;

  return <>{children}</>;
};

export default UnauthenticatedRoute;
