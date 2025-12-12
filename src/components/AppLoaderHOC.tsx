import { type ReactNode, Suspense } from "react";

const FullPageLoader = () => (
  <div className="flex items-center justify-center h-screen bg-white">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const AppLoaderHOC = ({ children }: { children: ReactNode }) => {
  return <Suspense fallback={<FullPageLoader />}>{children}</Suspense>;
};

export default AppLoaderHOC;
