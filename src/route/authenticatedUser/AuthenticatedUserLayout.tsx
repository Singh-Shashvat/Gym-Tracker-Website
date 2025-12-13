import { Outlet } from "react-router";

const AuthenticatedUserLayout = () => {
  return (
    <div className="bg-screen min-h-screen w-full">
      <div className="w-[calc(100vw - 192px)] xl:w-[calc(100vw - 256px)] mt-11 ml-16 h-fit scroll-auto px-6 py-10">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthenticatedUserLayout;
