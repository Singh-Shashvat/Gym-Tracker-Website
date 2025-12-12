import { Spinner } from "@/components/ui/Spinner";
import { useEffect } from "react";
import useAppNavigate from "@/hooks/useAppNavigate";

const AuthLoading = () => {
  const navigate = useAppNavigate();
  useEffect(() => {
    setTimeout(() => {
      navigate.toDashboard();
    }, 1000);
  }, [navigate]);
  return (
    <div className="flex items-center justify-center">
      <Spinner />
    </div>
  );
};

export default AuthLoading;
