import { AlertCircle } from "lucide-react";

interface ErrorProps {
  refresh?: boolean;
  backToHome?: () => void;
}

const Error = ({ refresh, backToHome }: ErrorProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 p-4">
      <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Something went wrong
      </h1>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        An unexpected error occurred.
      </p>
      <div className="flex gap-4">
        {backToHome && (
          <button
            onClick={backToHome}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
          >
            Back to Home
          </button>
        )}
        {refresh && (
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Refresh Page
          </button>
        )}
      </div>
    </div>
  );
};

export default Error;
