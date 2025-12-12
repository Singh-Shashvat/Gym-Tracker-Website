import { WifiOff } from "lucide-react";

interface NoInternetProps {
  handleOnClick?: () => void;
}

const NoInternet = ({ handleOnClick }: NoInternetProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 p-4">
      <WifiOff className="w-16 h-16 text-gray-400 mb-4" />
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        No Internet Connection
      </h1>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        Please check your internet connection and try again.
      </p>
      <button
        onClick={handleOnClick}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
      >
        Retry
      </button>
    </div>
  );
};

export default NoInternet;
