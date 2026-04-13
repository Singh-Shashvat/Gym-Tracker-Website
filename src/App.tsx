import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { HelmetProvider } from "react-helmet-async";
import Toaster from "./components/Toaster";
import { AwsAmplifyAuthProvider } from "./context/AwsAmplifyAuthProvider";
import AppLoaderHOC from "./components/AppLoaderHOC";
import NetworkWrapper, { NO_INTERNET_ERROR } from "./components/NetworkWrapper";
import Routes from "./route/Routes";
import NoInternet from "./components/NoInternet";
import Error from "./components/Error";
import "./App.css";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <ErrorBoundary
        fallbackRender={({ error, resetErrorBoundary }) =>
          (error as Error).message === NO_INTERNET_ERROR ? (
            <NoInternet handleOnClick={() => window.location.reload()} />
          ) : (
            <Error refresh backToHome={() => resetErrorBoundary()} />
          )
        }
      >
        <HelmetProvider>
          <AwsAmplifyAuthProvider>
            <QueryClientProvider client={queryClient}>
              <AppLoaderHOC>
                <NetworkWrapper>
                  <Routes />
                </NetworkWrapper>
              </AppLoaderHOC>
            </QueryClientProvider>
          </AwsAmplifyAuthProvider>
        </HelmetProvider>
      </ErrorBoundary>
      <Toaster />
    </>
  );
}

export default App;
