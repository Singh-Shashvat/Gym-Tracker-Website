import { Outlet } from "react-router";

const UnAuthenticatedUserLayout = () => {
  // This will help use to create a generic designs for the unauthenticated user

  return (
    <section className="bg-[url('/src/assets/images/bg.png')] bg-black bg-size-[100%_100%] bg-center ">
      <Outlet />
    </section>
  );
};

export default UnAuthenticatedUserLayout;
