import { BrowserRouter, Route, Routes as ReactRoutes } from "react-router-dom";

const Home = () => {
  return (
    <div className="text-center p-10">
      <h1 className="text-3xl font-bold mb-4">Welcome to Vite + React</h1>
      <p>Start building your app!</p>
    </div>
  );
};

const Routes = () => {
  // Note: The user wrapped <Routes /> in providers but NOT in <BrowserRouter>.
  // Usually <BrowserRouter> should be at the top level or wrapping Routes.
  // In the user's snippet, they have <Configs>... <Routes /> ...
  // If <Routes /> includes <BrowserRouter>, that works.
  // Or <BrowserRouter> could be in App.tsx. The snippet didn't show it.
  // I will include <BrowserRouter> inside this Routes component or suggest wrapping in App.tsx.
  // Given the snippet `<QueryClientProvider><AppLoaderHOC><NetworkWrapper><Routes /></NetworkWrapper>...`,
  // it's cleaner to put BrowserRouter here.
  return (
    <BrowserRouter>
      <ReactRoutes>
        <Route path="/" element={<Home />} />
        {/* Add more routes here */}
        <Route
          path="*"
          element={<div className="p-10 text-center">404 Not Found</div>}
        />
      </ReactRoutes>
    </BrowserRouter>
  );
};

export default Routes;
